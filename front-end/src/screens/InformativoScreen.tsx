import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
} from "react-native";

import {
  Ionicons,
  MaterialIcons,
} from "@expo/vector-icons";


// BOLINHAS DO FUNDO

const bolinhas = [
  { top: 40, left: 15, size: 35, color: "#D8C8EB" },
  { top: 110, right: 20, size: 55, color: "#C8E8D0" },
  { top: 250, left: -20, size: 70, color: "#E5D9F2" },
  { top: 390, right: -15, size: 45, color: "#CDEBD5" },
  { top: 540, left: 25, size: 28, color: "#BFA6D9" },
  { top: 700, right: 15, size: 65, color: "#D5EFD9" },
  { top: 880, left: -25, size: 55, color: "#DCCCEB" },
  { top: 1050, right: 25, size: 35, color: "#C2E5CB" },
  { top: 1200, left: 10, size: 60, color: "#E0D2ED" },
  { top: 1400, right: -20, size: 70, color: "#D1EBD7" },
  { top: 1600, left: -15, size: 45, color: "#CDB9DF" },
  { top: 1800, right: 20, size: 55, color: "#C8E8D0" },
];


// COMPONENTE DAS BOLINHAS

function BolinhasFundo() {
  return (
    <View
      pointerEvents="none"
      style={StyleSheet.absoluteFill}
    >
      {bolinhas.map((bolinha, index) => (
        <View
          key={index}
          style={{
            position: "absolute",
            top: bolinha.top,
            left: bolinha.left,
            right: bolinha.right,
            width: bolinha.size,
            height: bolinha.size,
            borderRadius: bolinha.size / 2,
            backgroundColor: bolinha.color,
            opacity: 0.6,
          }}
        />
      ))}
    </View>
  );
}


// TELA

export default function InformativoScreen() {
  return (
    <View style={styles.container}>

      {/* FUNDO DECORATIVO */}
      <BolinhasFundo />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >

        {/* Título */}

        <Text style={styles.titulo}>
          Informações sobre Misoginia
        </Text>

        <Text style={styles.introducao}>
          Entender o que é a misoginia ajuda a reconhecer
          comportamentos de preconceito, violência e
          desrespeito contra mulheres.
        </Text>


        {/* Imagem */}

        <Image
          source={require("../../assets/misoginia.png")}
          style={styles.imagem}
          resizeMode="contain"
        />


        {/* O que é? */}

        <View style={styles.card}>

          <View style={styles.tituloSecao}>
            <Ionicons
              name="information-circle"
              size={28}
              color="#6A4C93"
            />

            <Text style={styles.subtitulo}>
              O que é?
            </Text>
          </View>

          <Text style={styles.texto}>
            Misoginia é a aversão, desprezo ou preconceito
            contra mulheres. Pode aparecer em atitudes,
            falas, comportamentos ou sistemas que tratam
            mulheres como inferiores.
          </Text>

        </View>


        {/* Diferença */}

        <View style={styles.card}>

          <View style={styles.tituloSecao}>
            <Ionicons
              name="git-compare"
              size={27}
              color="#6A4C93"
            />

            <Text style={styles.subtitulo}>
              Misoginia × Machismo
            </Text>
          </View>

          <Text style={styles.texto}>
            Machismo é a crença de que homens são superiores
            às mulheres e que devem ocupar posições de
            autoridade.
          </Text>

          <Text style={styles.texto}>
            Já a misoginia representa hostilidade, desprezo
            ou ódio contra mulheres, podendo ser uma
            manifestação extrema do preconceito.
          </Text>

        </View>


        {/* Na prática */}

        <View style={styles.card}>

          <View style={styles.tituloSecao}>
            <Ionicons
              name="warning"
              size={27}
              color="#6A4C93"
            />

            <Text style={styles.subtitulo}>
              Na prática
            </Text>
          </View>

          <Text style={styles.texto}>
            A misoginia pode ocorrer por meio de humilhações,
            comentários ofensivos, discriminação, controle
            abusivo, violência psicológica, assédio e outras
            atitudes que diminuem ou desrespeitam mulheres.
          </Text>

        </View>


        {/* Como identificar */}

        <View style={styles.card}>

          <View style={styles.tituloSecao}>
            <MaterialIcons
              name="search"
              size={28}
              color="#6A4C93"
            />

            <Text style={styles.subtitulo}>
              Como identificar?
            </Text>
          </View>


          <View style={styles.item}>
            <Ionicons
              name="checkmark-circle"
              size={22}
              color="#4CAF50"
            />

            <Text style={styles.itemTexto}>
              Comentários que inferiorizam mulheres.
            </Text>
          </View>


          <View style={styles.item}>
            <Ionicons
              name="checkmark-circle"
              size={22}
              color="#4CAF50"
            />

            <Text style={styles.itemTexto}>
              Humilhações ou insultos relacionados ao fato
              de ser mulher.
            </Text>
          </View>


          <View style={styles.item}>
            <Ionicons
              name="checkmark-circle"
              size={22}
              color="#4CAF50"
            />

            <Text style={styles.itemTexto}>
              Controle sobre roupas, amizades ou decisões.
            </Text>
          </View>


          <View style={styles.item}>
            <Ionicons
              name="checkmark-circle"
              size={22}
              color="#4CAF50"
            />

            <Text style={styles.itemTexto}>
              Assédio e comentários ofensivos.
            </Text>
          </View>


          <View style={styles.item}>
            <Ionicons
              name="checkmark-circle"
              size={22}
              color="#4CAF50"
            />

            <Text style={styles.itemTexto}>
              Desvalorização da opinião ou capacidade
              das mulheres.
            </Text>
          </View>

        </View>


        {/* Importante */}

        <View style={styles.cardDestaque}>

          <View style={styles.tituloSecao}>
            <Ionicons
              name="shield-checkmark"
              size={28}
              color="#4CAF50"
            />

            <Text style={styles.subtituloVerde}>
              O que fazer?
            </Text>
          </View>

          <Text style={styles.texto}>
            Reconhecer comportamentos de misoginia é
            importante para buscar ajuda e proteção.
            Nenhuma mulher deve ser responsabilizada pela
            violência ou pelo preconceito que sofre.
          </Text>

          <Text style={styles.texto}>
            Se você estiver passando por uma situação de
            violência ou se sentir em perigo, procure uma
            pessoa de confiança e os serviços de apoio
            disponíveis.
          </Text>

        </View>


        {/* Mensagem final */}

        <View style={styles.mensagemFinal}>

          <Ionicons
            name="heart"
            size={35}
            color="#6A4C93"
          />

          <Text style={styles.mensagemTitulo}>
            Informação também é proteção
          </Text>

          <Text style={styles.mensagemTexto}>
            Conhecer e reconhecer a misoginia é um passo
            importante para combater o preconceito,
            promover respeito e fortalecer mulheres.
          </Text>

        </View>
        <View>
          <Text style={styles.copyright}>
                    © 2026 E.L.A.S. - Todos os direitos reservados
                  </Text>
                  <Text style={styles.demoVersion}>Versão de Demonstração</Text>
                  </View>

        {/* ESPAÇO FINAL */}

        <View style={{ height: 20 }} />

      </ScrollView>
    </View>
  );
}


// ESTILOS

const styles = StyleSheet.create({
  copyright: {
    fontSize: 12,
    color: '#8B6BAE',
    textAlign: 'center',
    marginBottom: 5,
  },
  demoVersion: {
    fontSize: 10,
    color: '#FF9800',
    textAlign: 'center',
    fontWeight: '600',
  },
  container: {
    flex: 1,
    backgroundColor: "#F8F6FF",
  },

  scrollContent: {
    paddingTop: 10,
    paddingBottom: 30,
  },


  // TÍTULO

  titulo: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#6A4C93",
    textAlign: "center",
    marginTop: 20,
    marginHorizontal: 20,
    marginBottom: 8,
  },

  introducao: {
    fontSize: 16,
    color: "#666666",
    textAlign: "center",
    lineHeight: 24,
    marginHorizontal: 25,
    marginBottom: 10,
  },


  // IMAGEM

  imagem: {
    width: "100%",
    height: 430,
    marginBottom: 5,
  },


  // CARDS

  card: {
    backgroundColor: "#FFFFFF",
    marginHorizontal: 15,
    marginBottom: 18,
    borderRadius: 18,
    padding: 18,

    elevation: 4,

    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.08,
    shadowRadius: 5,
  },


  cardDestaque: {
    backgroundColor: "#F1FAF3",
    marginHorizontal: 15,
    marginBottom: 18,
    borderRadius: 18,
    padding: 18,

    borderLeftWidth: 5,
    borderLeftColor: "#4CAF50",

    elevation: 4,

    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.08,
    shadowRadius: 5,
  },


  // TÍTULOS DAS SEÇÕES

  tituloSecao: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },

  subtitulo: {
    fontSize: 21,
    fontWeight: "bold",
    color: "#6A4C93",
    marginLeft: 9,
  },

  subtituloVerde: {
    fontSize: 21,
    fontWeight: "bold",
    color: "#4CAF50",
    marginLeft: 9,
  },


  // TEXTOS

  texto: {
    fontSize: 16.5,
    color: "#333333",
    lineHeight: 27,
    textAlign: "justify",
    marginBottom: 8,
  },


  // LISTA

  item: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 12,
  },

  itemTexto: {
    flex: 1,
    fontSize: 16,
    color: "#333333",
    lineHeight: 24,
    marginLeft: 9,
  },


  // MENSAGEM FINAL

  mensagemFinal: {
    backgroundColor: "#FFFFFF",
    marginHorizontal: 15,
    marginTop: 5,
    padding: 25,
    borderRadius: 20,
    alignItems: "center",

    borderWidth: 1,
    borderColor: "#E5DDF0",

    elevation: 3,
  },

  mensagemTitulo: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#6A4C93",
    textAlign: "center",
    marginTop: 10,
    marginBottom: 8,
  },

  mensagemTexto: {
    fontSize: 16,
    color: "#555555",
    lineHeight: 24,
    textAlign: "center",
  },

});