-- Asimov Coding School — migration 0006: corrige listar_professores_turma (42702)
-- Rode no SQL Editor depois da 0004. Idempotente.
-- Causa: os nomes dos parâmetros de saída colidiam com as colunas nas queries
-- internas (professor_id ambíguo). Correção: colunas qualificadas e ORDER BY ordinal.

create or replace function public.listar_professores_turma(p_turma uuid)
returns table (professor_id uuid, apelido text, papel text, desde timestamptz)
language plpgsql
security definer
set search_path = public
as $$
begin
  if not public.eh_professor_da_turma(p_turma) then
    raise exception 'voce nao e professor desta turma';
  end if;

  return query
    select t.professor_id, p.apelido, p.papel, t.criada_em
    from public.turmas t
    join public.perfis p on p.id = t.professor_id
    where t.id = p_turma

    union all

    select tp.professor_id, p.apelido, p.papel, tp.desde
    from public.turma_professores tp
    join public.perfis p on p.id = tp.professor_id
    where tp.turma_id = p_turma
      and tp.professor_id <> (
        select t2.professor_id from public.turmas t2 where t2.id = p_turma
      )

    order by 4;
  return;
end;
$$;

revoke all on function public.listar_professores_turma(uuid) from public;
grant execute on function public.listar_professores_turma(uuid) to authenticated;

notify pgrst, 'reload schema';
