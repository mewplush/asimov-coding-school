-- Asimov Coding School — migration 0002: zip dos Big Projects (VS Code)
-- Rode no SQL Editor depois da 0001. O app degrada sem ela (salva sem anexo).

alter table public.projetos_envios
  add column if not exists arquivo_url text;

insert into storage.buckets (id, name, public)
values ('projetos', 'projetos', false)
on conflict (id) do nothing;

-- Leitura: o dono, ou o professor de uma turma onde o dono está matriculado.
drop policy if exists projetos_storage_select on storage.objects;
create policy projetos_storage_select on storage.objects
  for select to authenticated
  using (
    bucket_id = 'projetos'
    and (
      (storage.foldername(name))[1] = auth.uid()::text
      or exists (
        select 1
        from public.matriculas m
        join public.turmas t on t.id = m.turma_id
        where m.aluno_id::text = (storage.foldername(name))[1]
          and t.professor_id = auth.uid()
      )
    )
  );

-- Escrita/remoção: só o dono, na própria pasta.
drop policy if exists projetos_storage_insert on storage.objects;
create policy projetos_storage_insert on storage.objects
  for insert to authenticated
  with check (
    bucket_id = 'projetos'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

drop policy if exists projetos_storage_update on storage.objects;
create policy projetos_storage_update on storage.objects
  for update to authenticated
  using (
    bucket_id = 'projetos'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

drop policy if exists projetos_storage_delete on storage.objects;
create policy projetos_storage_delete on storage.objects
  for delete to authenticated
  using (
    bucket_id = 'projetos'
    and (storage.foldername(name))[1] = auth.uid()::text
  );
