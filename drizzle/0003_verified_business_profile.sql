-- Apply the owner's newly supplied and verified Google Maps profile.
-- Preserve reviews, enquiry records and all unrelated website settings.
INSERT INTO settings (key, value)
VALUES ('googleBusinessProfileUrl', '"https://maps.app.goo.gl/KbFWLrGvZ5gPrCx69"')
ON CONFLICT(key) DO UPDATE SET value = excluded.value;
--> statement-breakpoint
INSERT INTO settings (key, value)
VALUES ('googleProfileConfirmed', 'true')
ON CONFLICT(key) DO UPDATE SET value = excluded.value;

--> statement-breakpoint
INSERT INTO settings (key, value)
VALUES ('googlePlaceId', '"ChIJf1GX44Ov5zsRcq12woWWtxA"')
ON CONFLICT(key) DO UPDATE SET value = excluded.value;
