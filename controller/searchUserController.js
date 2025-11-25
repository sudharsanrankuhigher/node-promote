const db = require("../config/db");
const  parseServiceIds  = require("../helper/parseId");


const getInfluencers = async (req, res) => {
  const { state, district, category, social_media, search } = req.body;

  try {
    let query = `
      SELECT 
        i.id, 
        i.name, 
        i.city, 
        i.state,
        s.services_id,
        MAX(s.instagram_subscribe) AS instagram_subscribe,
        MAX(s.youtube_subscribe) AS youtube_subscribe,
        MAX(s.facebook_subscribe) AS facebook_subscribe
      FROM influencer_table i
      JOIN influencer_social s ON i.id = s.influencer_id
      WHERE 1=1
    `;

    const params = [];
    let categoryIds = [];

    if (state) {
      query += ` AND i.state = ? `;
      params.push(state);
    }

    if (district) {
      query += ` AND i.city = ? `;
      params.push(district);
    }

    if (category) {
      query += ` AND JSON_CONTAINS(s.services_id, JSON_ARRAY(?)) `;
      params.push(category);
    }

    if (social_media && social_media.length > 0) {
      const socialConditions = [];

      if (social_media.includes("instagram"))
        socialConditions.push("s.instagram_subscribe > 0");
      if (social_media.includes("youtube"))
        socialConditions.push("s.youtube_subscribe > 0");
      if (social_media.includes("facebook"))
        socialConditions.push("s.facebook_subscribe > 0");

      query += ` AND (` + socialConditions.join(" OR ") + `) `;
    }

    // SEARCH BY CATEGORY NAME
    if (search) {
      const [cats] = await db.query(
        "SELECT id FROM categories WHERE category_name LIKE ?",
        [`%${search}%`]
      );

      if (cats.length > 0) {
        categoryIds = cats.map(c => c.id);
      }
    }

    // APPLY CATEGORY NAME → JSON MATCHING
    if (categoryIds.length > 0) {
      query += " AND (";
      categoryIds.forEach((id, idx) => {
        if (idx > 0) query += " OR ";
        query += " JSON_CONTAINS(s.services_id, JSON_ARRAY(?)) ";
        params.push(id);
      });
      query += ")";
    } else if (search) {
      query += " AND i.name LIKE ? ";
      params.push(`%${search}%`);
    }

    query += ` GROUP BY i.id, i.name, i.city, i.state, s.services_id `;

    const [rows] = await db.query(query, params);

    // ----------------------------
    // ADD CATEGORY DETAILS TO EACH INFLUENCER
    // ----------------------------
    for (let row of rows) {
      const serviceIds = parseServiceIds(row.services_id || "[]");

      if (serviceIds.length > 0) {
        const [catRows] = await db.query(
          `SELECT id, category_name FROM categories WHERE id IN (${serviceIds.join(",")})`
        );
        row.categories = catRows;
      } else {
        row.categories = [];
      }

      delete row.services_id;
    }

    res.json({
      status: 200,
      message: "Influencers fetched successfully",
      data: rows
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ status: 500, message: "Internal server error" });
  }
};

module.exports = { getInfluencers };
