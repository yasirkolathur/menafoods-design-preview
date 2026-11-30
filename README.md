# MENAFoods design preview
Static design prototypes for review only. Sample data only; not the live MENAFoods app. No source code, credentials or customer data.

Start at `p-eb6725bbe4f4/` (mode selection page). There are five modes. Every mode exposes the same features (customer, seller, driver, salesperson, admin, staff, Rewards & Earn, Business Hub, cash book / expenses). Modes differ only in visual layout and positioning. A feature that is not built in a mode yet opens in another mode and is labelled as such. Every screen carries a "Switch mode / pages" / "تغيير النمط / الصفحات" control (`p-eb6725bbe4f4/switch-theme.js`) that keeps the current screen or closest module and the language, lists the features of the current mode, and links back to the mode selection page.

The Direction C seller app is the visual reference for seller and must stay unchanged. Rewards & Earn and Business Hub are features, not modes; their full prototypes stay reachable from Calm Commerce v3.
