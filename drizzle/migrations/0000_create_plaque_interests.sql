CREATE TABLE public.plaque_interests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_name TEXT NOT NULL,
  source TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

GRANT ALL ON public.plaque_interests TO service_role;

ALTER TABLE public.plaque_interests ENABLE ROW LEVEL SECURITY;