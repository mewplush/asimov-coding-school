import { useState } from 'react';

const TERMOS_GLOSSARIO: { termo: string; nebula: string; java: string }[] = [
  { termo: 'falar / mostrar', nebula: 'falar(...)', java: 'System.out.println(...)' },
  { termo: 'declarar variável', nebula: 'declarar nome = valor', java: 'Tipo nome = valor;' },
  { termo: 'se / senão', nebula: 'se cond entao ... senao ... fim', java: 'if (cond) { ... } else { ... }' },
  { termo: 'enquanto', nebula: 'enquanto cond faca ... fim', java: 'while (cond) { ... }' },
  { termo: 'para cada', nebula: 'para cada x em lista faca', java: 'for (Tipo x : lista)' },
  { termo: 'função', nebula: 'funcao nome usando (args)', java: 'static Tipo nome(Tipo arg)' },
  { termo: 'retornar', nebula: 'retornar valor', java: 'return valor;' },
  { termo: 'parar / continuar', nebula: 'parar / continuar', java: 'break / continue' },
  { termo: 'tentar / capturar', nebula: 'tentar ... capturar erro', java: 'try { ... } catch (Exception e) { ... }' },
  { termo: 'conferir (pré-condição)', nebula: 'conferir cond usando "Tipo" detalhes "..."', java: 'if (!cond) throw new IllegalArgumentException("...")' },
  { termo: 'importar módulo', nebula: 'de modulos.x importar y', java: 'import pacote.Y;' },
  { termo: 'ponto de entrada', nebula: 'app.neb', java: 'class Main + main (a moldura)' },
  { termo: 'classe / construtor', nebula: 'classe Nome / construtor(esse, ...)', java: 'class Nome { Nome(...) { ... } }' },
  { termo: 'este objeto', nebula: 'esse', java: 'this' },
  { termo: 'campo privado (convenção)', nebula: 'esse.__interno', java: 'private (imposto pelo compilador)' },
  { termo: 'herança', nebula: 'classe B extende A', java: 'class B extends A' },
  { termo: 'método abstrato (convenção)', nebula: 'base que falha com conferir', java: 'abstract / interface' },
  { termo: 'objeto virando texto', nebula: 'funcao texto / "${obj}"', java: 'toString()' },
  { termo: 'lista', nebula: '[1, 2, 3] / tamanho(lista)', java: 'ArrayList<T> / lista.size(); int[] / arr.length' },
  { termo: 'dicionário', nebula: '{chave: valor}', java: 'HashMap<K, V>' },
  { termo: 'texto (string)', nebula: '"..." com ${interpolação}', java: 'String com + (sem interpolação)' },
  { termo: 'OpMode (FTC)', nebula: '—', java: 'extends OpMode: init/loop/stop' },
  { termo: 'hardwareMap (FTC)', nebula: '—', java: 'dicionário de hardware configurado' },
  { termo: 'mecanum (FTC)', nebula: '—', java: 'tração omnidirecional (frente/lateral/giro)' },
  { termo: 'encoder (FTC)', nebula: '—', java: 'ticks de posição do motor' },
  { termo: 'IMU / heading (FTC)', nebula: '—', java: 'orientação do robô em graus' },
  { termo: 'controle P/PID (FTC)', nebula: '—', java: 'potência = ganho × erro (saturada)' },
  { termo: 'máquina de estados (FTC)', nebula: '—', java: 'enum + switch sem bloquear o loop()' },
];

export function GlossarioPage({ aoVoltar }: { aoVoltar: () => void }) {
  const [busca, setBusca] = useState('');
  const filtrados = TERMOS_GLOSSARIO.filter((t) =>
    `${t.termo} ${t.nebula} ${t.java}`.toLowerCase().includes(busca.trim().toLowerCase()),
  );
  return (
    <main id="conteudo" className="pagina">
      <button type="button" className="btn" onClick={aoVoltar}>
        ← Voltar
      </button>
      <p className="breadcrumb">Glossário</p>
      <h1>Nebula → Java → FTC, termo a termo</h1>
      <p className="muted">
        A mesma ideia nas três grafias. Busque por conceito, comando ou palavra em inglês (loop, array, method)
        para reconhecer o vocabulário dos docs oficiais da FTC.
      </p>
      <div className="campo" style={{ maxWidth: '420px' }}>
        <label htmlFor="busca-glossario">Buscar termo</label>
        <input id="busca-glossario" value={busca} onChange={(e) => setBusca(e.target.value)} placeholder="ex.: loop, lista, this…" />
      </div>
      <div className="mapa-conceitos" style={{ marginTop: '1rem' }}>
        <table>
          <thead>
            <tr>
              <th>Termo no curso</th>
              <th>Em Nebula</th>
              <th>Em Java / FTC</th>
            </tr>
          </thead>
          <tbody>
            {filtrados.map((t) => (
              <tr key={t.termo}>
                <td><strong>{t.termo}</strong></td>
                <td><code className="cod">{t.nebula}</code></td>
                <td><code className="cod">{t.java}</code></td>
              </tr>
            ))}
            {filtrados.length === 0 && (
              <tr>
                <td colSpan={3}>Nenhum termo com “{busca}”.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <p className="muted">Versão completa no repositório: curriculum/glossario.md</p>
    </main>
  );
}

