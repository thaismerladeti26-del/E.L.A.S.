import React from "react";
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  Image,
  StyleSheet,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";

export default function ProdutoScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >

        {/* BOLINHAS DECORATIVAS */}
        <View style={[styles.bolinha, styles.bolinha1]} />
        <View style={[styles.bolinha, styles.bolinha2]} />
        <View style={[styles.bolinha, styles.bolinha3]} />
        <View style={[styles.bolinha, styles.bolinha4]} />
        <View style={[styles.bolinha, styles.bolinha5]} />
        <View style={[styles.bolinha, styles.bolinha6]} />

        {/* TÍTULO */}
        <Text style={styles.titulo}>
          Nosso Dispositivo
        </Text>

        <Text style={styles.subtituloTopo}>
          Chaveiro de proteção E.L.A.S.
        </Text>

        {/* IMAGEM */}
        <Image
          source={require("../../assets/chaveiro.png")}
          style={styles.imagem}
          resizeMode="contain"
        />

        {/* CARD - DIA A DIA */}
        <View style={styles.card}>
          <View style={styles.tituloCard}>
            <View style={styles.icone}>
              <Ionicons
                name="sparkles-outline"
                size={25}
                color="#6A4C93"
              />
            </View>

            <Text style={styles.subtitulo}>
              Pensado para o seu dia a dia
            </Text>
          </View>

          <Text style={styles.texto}>
            Na correria do dia a dia é comum esquecer pequenos itens de
            maquiagem. Por isso, o chaveiro E.L.A.S. possui um compartimento
            para um mini corretivo, permitindo pequenos retoques sempre
            que necessário.
          </Text>
        </View>

        {/* CARD - DISCRIÇÃO */}
        <View style={styles.card}>
          <View style={styles.tituloCard}>
            <View style={styles.icone}>
              <Ionicons
                name="eye-off-outline"
                size={25}
                color="#6A4C93"
              />
            </View>

            <Text style={styles.subtitulo}>
              Descrição
            </Text>
          </View>

          <Text style={styles.texto}>
            O produto foi desenvolvido para parecer um acessório comum.
            Seu design discreto permite que seja utilizado normalmente
            sem chamar atenção.
          </Text>
        </View>

        {/* CARD - TECNOLOGIA */}
        <View style={styles.card}>
          <View style={styles.tituloCard}>
            <View style={styles.icone}>
              <Ionicons
                name="hardware-chip-outline"
                size={25}
                color="#6A4C93"
              />
            </View>

            <Text style={styles.subtitulo}>
              Tecnologia Integrada
            </Text>
          </View>

          <Text style={styles.texto}>
            Além da função de armazenar um mini corretivo, o chaveiro
            possui um botão inteligente integrado ao aplicativo E.L.A.S.
          </Text>
        </View>

        {/* CARD - COMO UTILIZAR */}
        <View style={styles.card}>
          <View style={styles.tituloCard}>
            <View style={styles.icone}>
              <Ionicons
                name="finger-print-outline"
                size={25}
                color="#6A4C93"
              />
            </View>

            <Text style={styles.subtitulo}>
              Como utilizar
            </Text>
          </View>

          <Text style={styles.texto}>
            Em situações de emergência, basta realizar a sequência
            configurada no aplicativo. Por exemplo: pressionar duas vezes
            e manter o botão pressionado.
          </Text>

          <Text style={styles.texto}>
            O aplicativo poderá enviar um alerta com a localização em
            tempo real para os contatos de confiança ou serviços
            cadastrados.
          </Text>
        </View>

        {/* CARD - SEGURANÇA */}
        <View style={styles.card}>
          <View style={styles.tituloCard}>
            <View style={styles.icone}>
              <Ionicons
                name="shield-checkmark-outline"
                size={25}
                color="#4CAF50"
              />
            </View>

            <Text style={[styles.subtitulo, styles.subtituloVerde]}>
              Segurança
            </Text>
          </View>

          <Text style={styles.texto}>
            Todo o funcionamento foi pensado para ser rápido, discreto e
            fácil de utilizar, auxiliando a usuária em situações de risco
            sem levantar suspeitas.
          </Text>
        </View>

        {/* MENSAGEM FINAL */}
        <View style={styles.mensagemFinal}>
          <Ionicons
            name="heart"
            size={32}
            color="#6A4C93"
            style={styles.iconeFinal}
          />

          <Text style={styles.tituloFinal}>
            Você não está sozinha
          </Text>

          <Text style={styles.textoFinal}>
            O E.L.A.S. foi pensado para oferecer mais segurança, proteção e
            tranquilidade no dia a dia. Tecnologia e discrição juntas
            para ajudar você quando mais precisar.
          </Text>

          <Text style={styles.fraseFinal}>
            "Sua segurança importa. Sua vida importa."
          </Text>
        </View>

        <View>
                  <Text style={styles.copyright}>
                            © 2026 E.L.A.S. - Todos os direitos reservados
                          </Text>
                          <Text style={styles.demoVersion}>Versão de Demonstração</Text>
                          </View>

        {/* ESPAÇO FINAL */}
        <View style={{ height: 25 }} />

      </ScrollView>
    </SafeAreaView>
  );
}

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
    paddingBottom: 20,
    position: "relative",
  },

  /* Bolinhas decorativas */

  bolinha: {
    position: "absolute",
    borderRadius: 100,
    zIndex: 0,
  },

  bolinha1: {
    width: 55,
    height: 55,
    backgroundColor: "#E5D9F2",
    top: 25,
    left: -18,
  },

  bolinha2: {
    width: 35,
    height: 35,
    backgroundColor: "#C8E6C9",
    top: 115,
    right: 18,
  },

  bolinha3: {
    width: 75,
    height: 75,
    backgroundColor: "#DCCCEB",
    top: 330,
    right: -30,
  },

  bolinha4: {
    width: 42,
    height: 42,
    backgroundColor: "#BFE3C1",
    top: 570,
    left: -18,
  },

  bolinha5: {
    width: 60,
    height: 60,
    backgroundColor: "#E5D9F2",
    top: 850,
    right: -20,
  },

  bolinha6: {
    width: 32,
    height: 32,
    backgroundColor: "#C8E6C9",
    top: 1120,
    left: 15,
  },

  /* Título */

  titulo: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#6A4C93",
    textAlign: "center",
    marginTop: 20,
    marginBottom: 5,
    zIndex: 2,
  },

  subtituloTopo: {
    fontSize: 16,
    color: "#666666",
    textAlign: "center",
    marginBottom: 5,
    zIndex: 2,
  },

  /* Imagem */

  imagem: {
    width: "100%",
    height: 390,
    alignSelf: "center",
    zIndex: 2,
  },

  /* Cards */

  card: {
    backgroundColor: "#FFFFFF",
    marginHorizontal: 18,
    marginVertical: 8,
    padding: 20,
    borderRadius: 20,

    elevation: 5,

    shadowColor: "#000",
    shadowOpacity: 0.12,
    shadowRadius: 8,
    shadowOffset: {
      width: 0,
      height: 3,
    },

    zIndex: 2,
  },

  tituloCard: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },

  icone: {
    width: 45,
    height: 45,
    borderRadius: 14,
    backgroundColor: "#F1EBF8",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },

  subtitulo: {
    flex: 1,
    fontSize: 20,
    fontWeight: "bold",
    color: "#6A4C93",
  },

  subtituloVerde: {
    color: "#4CAF50",
  },

  texto: {
    fontSize: 16,
    color: "#333333",
    lineHeight: 25,
    textAlign: "justify",
  },

  /* Mensagem final */

  mensagemFinal: {
    backgroundColor: "#F1FAF3",
    marginHorizontal: 18,
    marginTop: 15,
    padding: 24,
    borderRadius: 22,

    borderWidth: 1,
    borderColor: "#D7ECD9",

    alignItems: "center",

    elevation: 4,

    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 7,
  },

  iconeFinal: {
    marginBottom: 8,
  },

  tituloFinal: {
    fontSize: 23,
    fontWeight: "bold",
    color: "#6A4C93",
    textAlign: "center",
    marginBottom: 12,
  },

  textoFinal: {
    fontSize: 16,
    color: "#333333",
    lineHeight: 25,
    textAlign: "center",
  },

  fraseFinal: {
    fontSize: 15,
    fontWeight: "bold",
    fontStyle: "italic",
    color: "#4CAF50",
    textAlign: "center",
    marginTop: 15,
  },

});