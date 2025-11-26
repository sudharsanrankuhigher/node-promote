const db = require("../config/db");
const  parseServiceIds  = require("../helper/parseId");



const homegetDetails = async (req, res) => {
    try {

        const userId = req.user.user_id;
        if (userId.length === 0) {
            return res.status(500).json({ status: 404, message: "User not found", error });
        }
        console.log('user id' , userId)

        // 1️⃣ Get all influencers
        const [influencers] = await db.query("SELECT id, name, image FROM influencer_table");

        let finalData = [];

        for (let inf of influencers) {
            // 2️⃣ Get all social rows for this influencer
            const [social] = await db.query(
                "SELECT * FROM influencer_social WHERE influencer_id = ?",
                [inf.id]
            );

            // No social → push empty response
            if (social.length === 0) {
                finalData.push({
                    id: inf.id,
                    influencer_name: inf.name,
                    image: inf.image,
                    total_views: 0,
                    instagram_subscribe: 0,
                    youtube_subscribe: 0,
                    facebook_subscribe: 0,
                    updatedAt: null,
                    services: []
                });
                continue;
            }

            // 3️⃣ Loop: calculate totals
            let totalViews = 0;
            let instagram = 0;
            let youtube = 0;
            let facebook = 0;
            let updatedAt = null;

            let serviceIds = [];

            social.forEach(item => {
                totalViews += item.views || 0;
                instagram += item.instagram_subscribe || 0;
                youtube += item.youtube_subscribe || 0;
                facebook += item.facebook_subscribe || 0;

                // serviceIds.push(item.services_id);
                 let ids = parseServiceIds(item.services_id || "[]");  // "[1,2,3]" → [1,2,3]
                serviceIds.push(...ids);  
                updatedAt = item.updatedAt; // last updated
                console.log("item.services_id",item.services_id)
            });
            console.log("serviceIds",serviceIds)

            // 4️⃣ Get category names for services
            let [categories] = await db.query(
                `SELECT id, category_name 
                 FROM categories 
                 WHERE id IN (?)`,
                 [serviceIds]
            );

            // 5️⃣ Prepare final influencer object
            finalData.push({
                id: inf.id,
                influencer_name: inf.name,
                image: inf.image || 'http://localhost:5050/uploads/categories/1763789381447.png',
                total_views: totalViews,
                instagram_subscribe: instagram,
                youtube_subscribe: youtube,
                facebook_subscribe: facebook,
                updatedAt,
                services: categories.map(c => ({
                    id: c.id,
                    name: c.category_name
                }))
            });
        }

     let [serviceRows] = await db.query(`SELECT * FROM categories`);
if (!serviceRows || serviceRows.length === 0) {
    serviceRows = [];
}
const banner = await db.query(`SELECT * FROM banner`)
if (banner[0].length === 0) {
    banner = []
}
        
                // 🔹 Fetch user subscriptions with subscription details
        const [subscriptions] = await db.query(
            `SELECT us.id AS user_subscription_id,
                    us.subscription_id,
                    us.start_date,
                    us.end_date,
                    us.plan_status,
                    us.updatedAt,
                    s.plan_name,
                    s.plan_connections,
                    s.plan_amount,
                    s.duration
             FROM user_subscription us
             JOIN subscription s ON us.subscription_id = s.id
             WHERE us.user_id = ?`,
            [user.user_id]
        );

        return res.status(200).json({
            success: true,
            message: "Influencer home data fetched successfully",
            data: {
                banner: banner[0],
                service : serviceRows,
                spotLigtPick: finalData,
                subscriptions: subscriptions
            }
        });

    } catch (error) {
        console.log(error);
        res.status(500).send({
            success: false,
            message: "Fetch home failed",
            error
        });
    }
};


module.exports = {homegetDetails}
