# Lola Doces

Projeto principal: `C:\Users\RENNER\Desktop\Lola doces`.

Catálogo: https://lola-doces.vercel.app

Painel: Endereço reservado definido em ADMIN_PANEL_PATH.

## Ativar o painel

1. Abra https://vercel.com/faguedes/lola-doces/settings/environment-variables
2. Adicione `ADMIN_ACCESS_KEY`, do tipo Sensitive, para Production. Use uma chave longa e aleatória (pelo menos 32 caracteres). Não coloque a chave no código, no Git ou em variáveis com prefixo PUBLIC.
3. Em Storage do projeto, conecte um Vercel Blob **público**. A criação pelo conector retornou 403; a CLI local não está autenticada. Essa etapa precisa ser concluída na conta Vercel.
4. Verifique se a conexão adicionou `BLOB_READ_WRITE_TOKEN` ou `BLOB_STORE_ID` e as variáveis OIDC correspondentes.
5. Faça Redeploy para aplicar as variáveis. Entre em `rota definida em ADMIN_PANEL_PATH` com sua chave.

Sem a chave, o painel fica fechado. Sem Blob, o catálogo de exemplo continua visível, mas salvar e enviar fotos retornam erro explícito. Não há falsa persistência em localStorage.

## Editar

Adicione, edite, esconda, exclua e ordene produtos; envie fotos JPG, PNG ou WebP de até 3 MB ou informe URLs HTTPS. Categorias podem ser criadas, renomeadas, removidas quando vazias e reordenadas. Clique em Publicar alterações para salvar. O WhatsApp é editável no painel, em formato 55 + DDD + número. O Instagram foi omitido conforme solicitado.

Produtos, preços e fotografias iniciais são ilustrativos. Substitua pelo catálogo real. A marca tipográfica foi reinterpretada com lettering arredondado e desenho de fouet, em vez de exibir a fotografia da placa.

## Desenvolvimento

Requer Node 24 e pnpm. `pnpm install`, `pnpm test`, `pnpm build`. `node preview.mjs` serve a prévia visual em http://127.0.0.1:4173 (sem backend de edição). Para testar funções use Vercel CLI autenticada e `vercel dev`.

## Segurança e armazenamento

Autenticação validada no servidor, comparação em tempo constante, cookie HttpOnly/Secure/SameSite=Strict de 8 horas, proteção de origem nas mutações, validação dos produtos e tipos de arquivo. Trocar ADMIN_ACCESS_KEY revoga as sessões existentes. Configure regras de rate limiting na Vercel antes de divulgar o painel para grandes públicos; o atraso em logins inválidos não substitui um limitador distribuído.

O Blob armazena versões públicas do catálogo e imagens públicas, nunca segredos. As versões permitem preservar dados anteriores. Existe verificação de revisão para evitar sobrescritas de abas desatualizadas, mas o Blob não oferece transação: prefira uma pessoa publicando de cada vez. Para múltiplos editores simultâneos, migre os registros para banco transacional. Fotos enviadas e versões anteriores são conservadas; excluí-las exige manutenção explícita.

## Deploy existente

Team: `team_n4fCu5vOdb05ddfLybVRIgoE`

Project: `prj_MsuELbuRUvfbvyyeQcPUjmwZcahl`

Deploy inicial feito pela API oficial da Vercel. Repositório: https://github.com/rennercand/catalog-lola.
