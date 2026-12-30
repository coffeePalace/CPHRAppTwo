-- Enable Supabase Realtime changes for the latest employee GPS positions.
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1
    FROM pg_publication_tables
    WHERE pubname = 'supabase_realtime'
      AND schemaname = 'public'
      AND tablename = 'location_current'
  ) THEN
    ALTER PUBLICATION supabase_realtime ADD TABLE public.location_current;
  END IF;
END $$;
