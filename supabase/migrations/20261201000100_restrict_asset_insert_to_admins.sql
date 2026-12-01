-- Solo un admin agrega activos (dominios, subdominios, IPs, rangos, ASN, orgs de código) y
-- registra la empresa: definen qué evalúa Warden. Los analistas siguen confirmando o descartando
-- lo que descubren las fuentes. register_company es security invoker, así que hereda esta regla.
-- El worker inserta con service role y no le afecta RLS.

drop policy "members insert" on public.assets;
create policy "admins insert" on public.assets
  for insert to authenticated with check (public.is_admin());

drop policy "members insert" on public.companies;
create policy "admins insert" on public.companies
  for insert to authenticated with check (public.is_admin() and created_by = auth.uid());
