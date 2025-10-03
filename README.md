# 🕹️ Colete a Orbe Flutuante - Jogo com Giroscópio

> Status do Projeto: Em desenvolvimento 🚧

---

### 📑 Tabela de Conteúdos
* [Descrição do Projeto](#descrição-do-projeto)
* [Demonstração da Aplicação](#demonstração-da-aplicação)
* [Funcionalidades](#-funcionalidades)
* [Tecnologias Utilizadas](#️-tecnologias-utilizadas)
* [Como Rodar o Projeto Localmente](#️-como-rodar-o-projeto-localmente)
* [Mecânica Central do Jogo (Giroscópio e Nível)](#-mecânica-central-do-jogo-giroscópio-e-nível)
* [Autor](#-autor)

---

### 📖 Descrição do Projeto
<p align="center">
Este é um jogo mobile multiplataforma desenvolvido em **React Native** com **Expo**. O objetivo é coletar orbes flutuantes usando o **giroscópio** do celular para controlar o movimento do jogador.
O projeto foca na exploração de sensores nativos (Giroscópio), implementação de lógica de jogo complexa (pontuação, tempo regressivo, sistema de níveis) e navegação por telas (Início, Jogo, Fim).
</p>

---

### 🎥 Demonstração da Aplicação
<p align="center">
    <img src="assets/images/Vídeo Orbe.gif" alt="Demonstração do Jogo" width="300"/> 
</p>

---

### 🚀 Funcionalidades

- **Controle por Giroscópio:** O jogador (bola coral) é controlado pela inclinação do celular (eixos X e Y do giroscópio), simulando um efeito de **"gravidade"**.
- **Sistema de Níveis Progressivo:**
    - O Nível inicial (Nível 1) começa com **1 orbe**.
    - Ao final de cada nível, o próximo nível adiciona mais uma orbe (Nível $N$ tem $N$ orbes).
- **Tempo Regressivo:** O jogo possui um timer.
- **Bônus de Tempo:** O tempo só é **aumentado** (+$5$ segundos) após todas as orbes de um nível terem sido coletadas, incentivando a "limpeza" completa da tela.
- **Pontuação e Recorde:** Contagem de orbes coletadas e registro da maior pontuação atingida.
- **Navegação Completa:** Possui telas de **Início** (`HomeScreen`), **Jogo** (`ColeteOrbe`) e **Fim de Jogo** (`GameOverScreen`).
- **Recursos Pós-Game:** Botões de "Jogar Novamente" e "Página Inicial" na tela de Fim de Jogo.

---

### 🛠️ Tecnologias Utilizadas

- **[React Native](https://reactnative.dev/)**
- **[Expo](https://expo.dev/)** (Para acesso fácil ao giroscópio)
- **[TypeScript](https://www.typescriptlang.org/)**
- **[Expo Sensors (Giroscópio)](https://docs.expo.dev/versions/latest/sdk/gyroscope/)**
- **Sistema de Gerenciamento de Telas (Custom Hooks)**

---

### ⚙️ Como Rodar o Projeto Localmente

O projeto requer um dispositivo móvel real (iOS ou Android) para testar a funcionalidade do giroscópio.

```bash
# 1. Clone o repositório
$ git clone https://github.com/gabrielcamargogsilva/Projeto-Colete-Orbe.git

# 2. Acesse o diretório
$ cd Projeto-Colete-Orbe

# 3. Instale as dependências
$ npm install
# ou
$ yarn install

# 4. Inicie o servidor de desenvolvimento
$ npm start
```

Após executar `npm start`, pressione `w` para abrir no navegador ou escaneie o QR Code com o app **Expo Go** no celular.

---

## ✨ Mecânica Central do Jogo (Giroscópio e Nível)

### Controle de Movimento ("Gravidade")

O movimento do jogador foi calibrado para simular o efeito de gravidade:

Inclinar para baixo/direita no celular move o jogador para baixo/direita na tela.

A sensibilidade é controlada pela constante **GYRO_SENSITIVITY**, atualmente ajustada para 5 para um controle mais suave.

## 📈 Fluxo de Nível e Orbes (Mecânica Central)

| Nível | Orbes Iniciais | Ação ao Coletar uma Orbe | Condição para Próximo Nível e Bônus |
| :---: | :---: | :--- | :--- |
| **N** | **N** orbes | A orbe é **removida** da tela (não é substituída). | Todas as **N** orbes do nível devem ser coletadas. |
| **Ganhos** | Nenhuma orbe é gerada. | A pontuação é incrementada. | **+5 segundos** adicionais são concedidos e o nível avança para **N+1**. |

Esta lógica garante que o jogador deve limpar a tela totalmente antes de ganhar mais tempo e enfrentar a próxima dificuldade.

## 👨‍💻 Autor

Desenvolvido por **Gabriel Camargo Gonçalves Silva**.  
