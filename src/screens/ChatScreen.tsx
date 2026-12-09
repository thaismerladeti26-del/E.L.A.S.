import React, { useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";

import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  TextInput,
  Alert,
  Modal,
} from "react-native";

import {
  Ionicons,
  MaterialIcons,
  FontAwesome,
} from "@expo/vector-icons";

export default function ChatScreen() {

  // CONTATO ATUAL

  const [contato, setContato] = useState({
    id: "1",
    nome: "Maria Rita",
    online: true,
  });

  const [menuContatos, setMenuContatos] = useState(false);
  const [menuOpcoes, setMenuOpcoes] = useState(false);
  const [menuEmoji, setMenuEmoji] = useState(false);
  const [mensagem, setMensagem] = useState("");
  const [gravando, setGravando] = useState(false);

  // CONTATOS

  const contatos = [
    {
      id: "1",
      nome: "Maria Rita",
      online: true,
    },
    {
      id: "2",
      nome: "Ana Clara",
      online: true,
    },
    {
      id: "3",
      nome: "Juliana",
      online: false,
    },
    {
      id: "4",
      nome: "Patrulha Maria da Penha",
      online: true,
    },
  ];

  // CONVERSAS

  const [conversas, setConversas] = useState({
    "1": [
      {
        id: "1",
        tipo: "texto",
        texto: "Olá! Como você está se sentindo?",
        remetente: "Maria Rita",
        horario: "09:30",
        eu: false,
      },
      {
        id: "2",
        tipo: "texto",
        texto: "Estou melhorando, obrigada por perguntar ❤️",
        remetente: "Você",
        horario: "09:31",
        eu: true,
      },
      {
        id: "3",
        tipo: "texto",
        texto: "Caso você precise de alguma coisa, estarei aqui ❤️",
        remetente: "Maria Rita",
        horario: "09:31",
        eu: false,
      },
    ],

    "2": [
      {
        id: "4",
        tipo: "texto",
        texto: "Oi! Tudo bem? Se quiser conversar, estou aqui 😊",
        remetente: "Ana Clara",
        horario: "10:15",
        eu: false,
      },
    ],

    "3": [
      {
        id: "5",
        tipo: "texto",
        texto: "Oi! Vi sua mensagem. Quando puder, me chama.",
        remetente: "Juliana",
        horario: "11:20",
        eu: false,
      },
    ],

    "4": [
      {
        id: "6",
        tipo: "texto",
        texto:
          "Olá. A Patrulha Maria da Penha está sempre disponível para você.",
        remetente: "Patrulha Maria da Penha",
        horario: "12:00",
        eu: false,
      },
      {
        id: "7",
        tipo: "texto",
        texto: "Caso de emergência, entre em contato imediatamente.",
        remetente: "Patrulha Maria da Penha",
        horario: "12:00",
        eu: false,
      },
    ],
  });

  const mensagens = conversas[contato.id] || [];

  // ENVIAR TEXTO

  function enviarMensagem() {
    if (mensagem.trim() === "") {
      return;
    }

    const novaMensagem = {
      id: Date.now().toString(),
      tipo: "texto",
      texto: mensagem.trim(),
      remetente: "Você",
      horario: "Agora",
      eu: true,
    };

    setConversas((conversasAtuais) => ({
      ...conversasAtuais,

      [contato.id]: [
        ...(conversasAtuais[contato.id] || []),
        novaMensagem,
      ],
    }));

    setMensagem("");
  }

  // SELECIONAR CONTATO

  function selecionarContato(pessoa) {
    setContato(pessoa);
    setMenuContatos(false);
    setMensagem("");
  }

  // ADICIONAR MENSAGEM ESPECIAL

  function adicionarMensagemEspecial(tipo, texto) {
    const novaMensagem = {
      id: Date.now().toString(),
      tipo: tipo,
      texto: texto,
      remetente: "Você",
      horario: "Agora",
      eu: true,
    };

    setConversas((conversasAtuais) => ({
      ...conversasAtuais,

      [contato.id]: [
        ...(conversasAtuais[contato.id] || []),
        novaMensagem,
      ],
    }));
  }

  // EMERGÊNCIA

  function emergencia() {
    Alert.alert(
      "EMERGÊNCIA",
      "Deseja enviar um alerta de emergência?\n\n(modo demonstração)",
      [
        {
          text: "Cancelar",
          style: "cancel",
        },

        {
          text: "ENVIAR ALERTA",
          style: "destructive",

          onPress: () => {
            adicionarMensagemEspecial(
              "emergencia",
              "ALERTA DE EMERGÊNCIA ENVIADO"
            );

            Alert.alert(
              "Alerta enviado!",
              "O alerta foi registrado.\n\n(modo demonstração)"
            );
          },
        },
      ]
    );
  }

  // LOCALIZAÇÃO

  function enviarLocalizacao() {
    Alert.alert(
      "Localização",
      "Deseja compartilhar sua localização?\n\n(modo demonstração)",
      [
        {
          text: "Cancelar",
          style: "cancel",
        },

        {
          text: "Enviar",

          onPress: () => {
            adicionarMensagemEspecial(
              "localizacao",
              "Minha localização atual"
            );

            Alert.alert(
              "Localização enviada",
              `Localização enviada para ${contato.nome}.\n\n(modo demonstração)`
            );
          },
        },
      ]
    );
  }

  // FOTO

  function enviarFoto() {
    Alert.alert(
      "Foto",
      "Escolha uma opção:",
      [
        {
          text: "Câmera",

          onPress: () => {
            adicionarMensagemEspecial(
              "foto",
              "Foto enviada pela câmera"
            );

            Alert.alert(
              "Câmera",
              "A câmera seria aberta aqui.\n\n(modo demonstração)"
            );
          },
        },

        {
          text: "Galeria",

          onPress: () => {
            adicionarMensagemEspecial(
              "foto",
              "Foto enviada da galeria"
            );

            Alert.alert(
              "Galeria",
              "A galeria seria aberta aqui.\n\n(modo demonstração)"
            );
          },
        },

        {
          text: "Cancelar",
          style: "cancel",
        },
      ]
    );
  }

  // ÁUDIO

  function controlarAudio() {
    if (!gravando) {
      setGravando(true);

      Alert.alert(
        "Gravando",
        "Toque novamente no microfone para finalizar."
      );
    } else {
      setGravando(false);

      adicionarMensagemEspecial(
        "audio",
        "Áudio enviado • 0:05\n(modo demonstração)"
      );
    }
  }

  // EMOJI

  function adicionarEmoji(emoji) {
    setMensagem((textoAtual) => textoAtual + emoji);
  }

  // ANEXO

  function abrirAnexo() {
    Alert.alert(
      "Anexo",
      "Escolha o que deseja enviar:",
      [
        {
          text: "Foto",
          onPress: enviarFoto,
        },

        {
          text: "Localização",
          onPress: enviarLocalizacao,
        },

        {
          text: "Documento",

          onPress: () => {
            adicionarMensagemEspecial(
              "documento",
              "Documento enviado\n(modo demonstração)"
            );
          },
        },

        {
          text: "Cancelar",
          style: "cancel",
        },
      ]
    );
  }

  // LIGAÇÃO

  function ligar() {
    Alert.alert(
      "Ligação",
      `Deseja ligar para ${contato.nome}?\n\n(modo demonstração)`,
      [
        {
          text: "Cancelar",
          style: "cancel",
        },

        {
          text: "Ligar",

          onPress: () => {
            Alert.alert(
              "Ligando...",
              `Chamando ${contato.nome}\n\n(modo demonstração)`
            );
          },
        },
      ]
    );
  }

  // VIDEOCHAMADA

  function videochamada() {
    Alert.alert(
      "Videochamada",
      `Iniciando videochamada com ${contato.nome}...\n\n(modo demonstração)`
    );
  }

  // RENDERIZAR MENSAGENS

  function renderMensagem({ item }) {
    return (
      <View
        style={[
          styles.bolha,

          item.eu
            ? styles.minhaMensagem
            : styles.outraMensagem,

          item.tipo === "emergencia" &&
            styles.bolhaEmergencia,

          item.tipo === "localizacao" &&
            styles.bolhaLocalizacao,
        ]}
      >

        {!item.eu && (
          <Text style={styles.nomeMensagem}>
            {item.remetente}
          </Text>
        )}

        {/* TEXTO */}

        {item.tipo === "texto" && (
          <Text style={styles.msg}>
            {item.texto}
          </Text>
        )}

        {/* ÁUDIO */}

        {item.tipo === "audio" && (
          <TouchableOpacity
            style={styles.audioMensagem}
            onPress={() => {
              Alert.alert(
                "Áudio",
                "Reproduzindo áudio...\n\n(modo demonstração)"
              );
            }}
          >
            <Ionicons
              name="play-circle"
              size={40}
              color="#FFF"
            />

            <View style={styles.audioInfo}>
              <Text style={styles.audioTexto}>
                Áudio
              </Text>

              <Text style={styles.audioDuracao}>
                0:05
              </Text>
            </View>
          </TouchableOpacity>
        )}

        {/* FOTO */}

        {item.tipo === "foto" && (
          <TouchableOpacity
            onPress={() => {
              Alert.alert(
                "Foto",
                "Visualizando foto...\n\n(modo demonstração)"
              );
            }}
          >
            <View style={styles.fotoMensagem}>
              <Ionicons
                name="image"
                size={45}
                color="#FFF"
              />

              <Text style={styles.fotoTexto}>
                {item.texto}
              </Text>
            </View>
          </TouchableOpacity>
        )}

        {/* LOCALIZAÇÃO */}

        {item.tipo === "localizacao" && (
          <TouchableOpacity
            style={styles.localizacaoMensagem}
            onPress={() => {
              Alert.alert(
                "Localização",
                "Abrindo localização no mapa...\n\n(modo demonstração)"
              );
            }}
          >
            <Ionicons
              name="location"
              size={45}
              color="#FFF"
            />

            <Text style={styles.msg}>
              Localização compartilhada
            </Text>

            <Text style={styles.verMapa}>
              Toque para visualizar
            </Text>
          </TouchableOpacity>
        )}

        {/* EMERGÊNCIA */}

        {item.tipo === "emergencia" && (
          <View>
            <Ionicons
              name="warning"
              size={35}
              color="#FFF"
            />

            <Text style={styles.emergenciaTexto}>
              {item.texto}
            </Text>
          </View>
        )}

        {/* DOCUMENTO */}

        {item.tipo === "documento" && (
          <TouchableOpacity
            onPress={() => {
              Alert.alert(
                "Documento",
                "Abrindo documento...\n\n(modo demonstração)"
              );
            }}
          >
            <View style={styles.documentoMensagem}>
              <Ionicons
                name="document-text"
                size={35}
                color="#FFF"
              />

              <Text style={styles.msg}>
                Documento enviado
              </Text>
            </View>
          </TouchableOpacity>
        )}

        <Text style={styles.hora}>
          {item.horario} {item.eu ? "✓✓" : ""}
        </Text>
      </View>
    );
  }

  // TELA

  return (
    <SafeAreaView
      style={styles.container}
      edges={["top", "bottom"]}
    >

      {/* Bolinhas roxas e verde-claras no fundo suave */}

      <View
        pointerEvents="none"
        style={styles.decoracaoFundo}
      >
        <View style={styles.bolinhaFundo1} />
        <View style={styles.bolinhaFundo2} />
        <View style={styles.bolinhaFundo3} />
        <View style={styles.bolinhaFundo4} />
        <View style={styles.bolinhaFundo5} />
        <View style={styles.bolinhaFundo6} />
        <View style={styles.bolinhaFundo7} />
      </View>

      {/* Cabeçalho */}

      <View style={styles.header}>

        {/* BOLINHAS DECORATIVAS SUAVES */}

        <View style={styles.bolinhaDecoracao2} />
        <View style={styles.bolinhaDecoracao3} />

        <TouchableOpacity
          style={styles.contatoHeader}
          onPress={() => setMenuContatos(true)}
        >

          <View style={styles.avatarPequeno}>
            <Text style={styles.avatarTextoPequeno}>
              {contato.nome.charAt(0)}
            </Text>
          </View>

          <View>
            <Text style={styles.nome}>
              {contato.nome}
            </Text>

            <Text style={styles.status}>
              {contato.online
                ? "Online"
                : "Offline"}
            </Text>
          </View>

          <Ionicons
            name="chevron-down"
            size={18}
            color="#FFF"
            style={{ marginLeft: 8 }}
          />

        </TouchableOpacity>

        <View style={styles.icones}>

          <TouchableOpacity
            style={styles.botaoHeader}
            onPress={ligar}
          >
            <Ionicons
              name="call"
              size={21}
              color="#FFF"
            />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.botaoHeader}
            onPress={videochamada}
          >
            <Ionicons
              name="videocam"
              size={22}
              color="#FFF"
            />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.botaoHeader}
            onPress={() => setMenuOpcoes(true)}
          >
            <Ionicons
              name="ellipsis-vertical"
              size={22}
              color="#FFF"
            />
          </TouchableOpacity>

        </View>
      </View>

      {/* Botões rápidos */}

      <View style={styles.atalhos}>

        <TouchableOpacity
          style={styles.emergencia}
          onPress={emergencia}
        >
          <Ionicons
            name="warning"
            size={18}
            color="#FFF"
          />

          <Text style={styles.textoBotao}>
            Emergência
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.localizacao}
          onPress={enviarLocalizacao}
        >
          <Ionicons
            name="location"
            size={18}
            color="#FFF"
          />

          <Text style={styles.textoBotao}>
            Localização
          </Text>
        </TouchableOpacity>

      </View>

      {/* Mensagens */}

      <FlatList
        style={styles.lista}
        data={mensagens}
        keyExtractor={(item) => item.id}
        renderItem={renderMensagem}
        ListFooterComponent={
          <View style={styles.mensagemFinal}>
            <Ionicons
              name="heart-circle"
              size={30}
              color="#6A4C93"
            />
            <Text style={styles.mensagemFinalTitulo}>
              Você não está sozinha
            </Text>
            <Text style={styles.mensagemFinalTexto}>
              Este é um espaço de apoio, acolhimento e escuta.
              Compartilhe apenas o que se sentir confortável.
            </Text>
          </View>
        }
        contentContainerStyle={{
          paddingVertical: 10,
          paddingBottom: 18,
        }}
      />

      {/* Barra de mensagem */}

      <View style={styles.inputArea}>

        {/* BOTÃO DE EMOJI */}

        <TouchableOpacity
          style={styles.iconeBarra}
          onPress={() => setMenuEmoji(!menuEmoji)}
        >
          <FontAwesome
            name="smile-o"
            size={24}
            color={menuEmoji ? "#6A4C93" : "#666"}
          />
        </TouchableOpacity>

        {/* ANEXO */}

        <TouchableOpacity
          style={styles.iconeBarra}
          onPress={abrirAnexo}
        >
          <Ionicons
            name="attach"
            size={25}
            color="#666"
          />
        </TouchableOpacity>

        {/* CÂMERA */}

        <TouchableOpacity
          style={styles.iconeBarra}
          onPress={enviarFoto}
        >
          <MaterialIcons
            name="photo-camera"
            size={25}
            color="#666"
          />
        </TouchableOpacity>

        {/* CAMPO DE TEXTO */}

        <TextInput
          placeholder="Digite uma mensagem..."
          placeholderTextColor="#999"
          style={styles.input}
          value={mensagem}
          onChangeText={setMensagem}
          multiline
        />

        {/* BOTÃO ENVIAR */}

        {mensagem.trim() !== "" && (
          <TouchableOpacity
            style={styles.botaoEnviar}
            onPress={enviarMensagem}
          >
            <Ionicons
              name="send"
              size={23}
              color="#FFF"
            />
          </TouchableOpacity>
        )}

        {/* MICROFONE */}

        {mensagem.trim() === "" && (
          <TouchableOpacity
            style={styles.botaoMic}
            onPress={controlarAudio}
          >
            <Ionicons
              name={
                gravando
                  ? "stop-circle"
                  : "mic"
              }
              size={29}
              color={
                gravando
                  ? "#D32F2F"
                  : "#6A4C93"
              }
            />
          </TouchableOpacity>
        )}

      </View>

      {/* Sugestões de emojis */}

      {menuEmoji && (
        <View style={styles.painelEmoji}>

          <View style={styles.tituloComIcone}>
            <Ionicons name="happy-outline" size={19} color="#6A4C93" />
            <Text style={styles.tituloEmoji}>
              Emojis
            </Text>
          </View>

          <View style={styles.linhaEmoji}>

            <TouchableOpacity
              onPress={() => adicionarEmoji("❤️")}
            >
              <Text style={styles.emoji}>❤️</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => adicionarEmoji("😊")}
            >
              <Text style={styles.emoji}>😊</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => adicionarEmoji("😂")}
            >
              <Text style={styles.emoji}>😂</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => adicionarEmoji("😍")}
            >
              <Text style={styles.emoji}>😍</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => adicionarEmoji("🥰")}
            >
              <Text style={styles.emoji}>🥰</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => adicionarEmoji("😘")}
            >
              <Text style={styles.emoji}>😘</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => adicionarEmoji("😢")}
            >
              <Text style={styles.emoji}>😢</Text>
            </TouchableOpacity>

          </View>

          <View style={styles.linhaEmoji}>

            <TouchableOpacity
              onPress={() => adicionarEmoji("😭")}
            >
              <Text style={styles.emoji}>😭</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => adicionarEmoji("😡")}
            >
              <Text style={styles.emoji}>😡</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => adicionarEmoji("😱")}
            >
              <Text style={styles.emoji}>😱</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => adicionarEmoji("🙏")}
            >
              <Text style={styles.emoji}>🙏</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => adicionarEmoji("👍")}
            >
              <Text style={styles.emoji}>👍</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => adicionarEmoji("👏")}
            >
              <Text style={styles.emoji}>👏</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => adicionarEmoji("🚨")}
            >
              <Text style={styles.emoji}>🚨</Text>
            </TouchableOpacity>

          </View>

          <View style={styles.linhaEmoji}>

            <TouchableOpacity
              onPress={() => adicionarEmoji("❤️")}
            >
              <Text style={styles.emoji}>❤️</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => adicionarEmoji("💜")}
            >
              <Text style={styles.emoji}>💜</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => adicionarEmoji("💗")}
            >
              <Text style={styles.emoji}>💗</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => adicionarEmoji("💪")}
            >
              <Text style={styles.emoji}>💪</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => adicionarEmoji("✨")}
            >
              <Text style={styles.emoji}>✨</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => adicionarEmoji("🌸")}
            >
              <Text style={styles.emoji}>🌸</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => adicionarEmoji("🫂")}
            >
              <Text style={styles.emoji}>🫂</Text>
            </TouchableOpacity>

          </View>

        </View>
      )}

      {/* Menu de contatos */}

      <Modal
        visible={menuContatos}
        transparent
        animationType="slide"
        onRequestClose={() =>
          setMenuContatos(false)
        }
      >

        <View style={styles.modalFundo}>

          <View style={styles.modal}>

            <View style={styles.modalHeader}>

              <View style={styles.tituloComIcone}>
                <Ionicons name="chatbubbles-outline" size={22} color="#6A4C93" />
                <Text style={styles.modalTitulo}>
                  Conversas
                </Text>
              </View>

              <TouchableOpacity
                onPress={() =>
                  setMenuContatos(false)
                }
              >
                <Ionicons
                  name="close"
                  size={28}
                  color="#333"
                />
              </TouchableOpacity>

            </View>

            <Text style={styles.subtitulo}>
              Escolha com quem deseja conversar:
            </Text>

            {contatos.map((pessoa) => (

              <TouchableOpacity
                key={pessoa.id}
                style={[
                  styles.contatoItem,

                  contato.id === pessoa.id &&
                    styles.contatoSelecionado,
                ]}
                onPress={() =>
                  selecionarContato(pessoa)
                }
              >

                <View style={styles.avatar}>

                  <Text style={styles.avatarTexto}>
                    {pessoa.nome.charAt(0)}
                  </Text>

                </View>

                <View style={styles.infoContato}>

                  <Text style={styles.nomeContato}>
                    {pessoa.nome}
                  </Text>

                  <Text style={styles.statusContato}>
                    {pessoa.online
                      ? "Online"
                      : "Offline"}
                  </Text>

                </View>

                {contato.id === pessoa.id && (
                  <Ionicons
                    name="checkmark-circle"
                    size={24}
                    color="#6A4C93"
                  />
                )}

              </TouchableOpacity>

            ))}

          </View>

        </View>

      </Modal>

      {/* Menu de opções */}

      <Modal
        visible={menuOpcoes}
        transparent
        animationType="fade"
        onRequestClose={() =>
          setMenuOpcoes(false)
        }
      >

        <TouchableOpacity
          style={styles.menuFundo}
          activeOpacity={1}
          onPress={() =>
            setMenuOpcoes(false)
          }
        >

          <View style={styles.menuOpcoes}>

            <TouchableOpacity
              style={styles.opcao}
              onPress={() => {

                setMenuOpcoes(false);

                Alert.alert(
                  "Pesquisar",
                  "Pesquisa nesta conversa."
                );

              }}
            >

              <Ionicons
                name="search"
                size={22}
                color="#6A4C93"
              />

              <Text style={styles.textoOpcao}>
                Pesquisar
              </Text>

            </TouchableOpacity>

            <TouchableOpacity
              style={styles.opcao}
              onPress={() => {

                setMenuOpcoes(false);

                Alert.alert(
                  "Notificações",
                  "Notificações silenciadas."
                );

              }}
            >

              <Ionicons
                name="notifications-off"
                size={22}
                color="#6A4C93"
              />

              <Text style={styles.textoOpcao}>
                Silenciar notificações
              </Text>

            </TouchableOpacity>

            <TouchableOpacity
              style={styles.opcao}
              onPress={() => {

                setMenuOpcoes(false);

                Alert.alert(
                  "Contato",
                  `Você está conversando com ${contato.nome}.`
                );

              }}
            >

              <Ionicons
                name="person"
                size={22}
                color="#6A4C93"
              />

              <Text style={styles.textoOpcao}>
                Ver contato
              </Text>

            </TouchableOpacity>

          </View>

        </TouchableOpacity>

      </Modal>

    </SafeAreaView>
  );
}

// ESTILOS

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#F8F6FF",
  },

  // BOLINHAS ROXAS E VERDE-CLARAS DO FUNDO

  decoracaoFundo: {
    ...StyleSheet.absoluteFillObject,
    overflow: "hidden",
  },

  bolinhaFundo1: {
    position: "absolute",
    width: 110,
    height: 110,
    borderRadius: 60,
    backgroundColor: "#E9DDF5",
    top: 120,
    right: -45,
  },

  bolinhaFundo2: {
    position: "absolute",
    width: 45,
    height: 45,
    borderRadius: 25,
    backgroundColor: "#DDF2E2",
    top: 210,
    left: 18,
  },

  bolinhaFundo3: {
    position: "absolute",
    width: 20,
    height: 20,
    borderRadius: 12,
    backgroundColor: "#D7C5E8",
    top: 290,
    left: 80,
  },

  bolinhaFundo4: {
    position: "absolute",
    width: 75,
    height: 75,
    borderRadius: 40,
    backgroundColor: "#E9DDF5",
    top: 390,
    right: 15,
  },

  bolinhaFundo5: {
    position: "absolute",
    width: 28,
    height: 28,
    borderRadius: 15,
    backgroundColor: "#DCEFE2",
    top: 500,
    left: -5,
  },

  bolinhaFundo6: {
    position: "absolute",
    width: 95,
    height: 95,
    borderRadius: 50,
    backgroundColor: "#EDE5F6",
    bottom: 115,
    left: -40,
  },

  bolinhaFundo7: {
    position: "absolute",
    width: 35,
    height: 35,
    borderRadius: 20,
    backgroundColor: "#CFE8D7",
    bottom: 180,
    right: 35,
  },

  // CABEÇALHO

  header: {
    backgroundColor: "#6A4C93",
    paddingHorizontal: 13,
    paddingTop: 7,
    paddingBottom: 10,

    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",

    elevation: 5,

    shadowColor: "#000",

    shadowOffset: {
      width: 0,
      height: 3,
    },

    shadowOpacity: 0.15,
    shadowRadius: 4,
  },

  contatoHeader: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },

  avatarPequeno: {
    width: 42,
    height: 42,
    borderRadius: 22,
    backgroundColor: "#8B6BAE",

    justifyContent: "center",
    alignItems: "center",

    marginRight: 9,
  },

  avatarTextoPequeno: {
    color: "#FFF",
    fontSize: 19,
    fontWeight: "bold",
  },

  nome: {
    fontSize: 19,
    color: "#FFF",
    fontWeight: "bold",
  },

  status: {
    color: "#FFF",
    fontSize: 12,
    marginTop: 2,
  },

  icones: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },

  botaoHeader: {
    width: 40,
    height: 40,
    borderRadius: 20,

    backgroundColor: "rgba(255,255,255,0.12)",

    justifyContent: "center",
    alignItems: "center",

    marginLeft: 2,

    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.08)",
  },

  // BOTÕES RÁPIDOS

  atalhos: {
    flexDirection: "row",
    justifyContent: "space-evenly",

    paddingVertical: 7,

    backgroundColor: "#F8F6FF",
  },

  emergencia: {
    backgroundColor: "#D32F2F",

    paddingVertical: 9,
    paddingHorizontal: 15,

    borderRadius: 22,

    flexDirection: "row",
    alignItems: "center",
  },

  localizacao: {
    backgroundColor: "#4CAF50",

    paddingVertical: 9,
    paddingHorizontal: 15,

    borderRadius: 22,

    flexDirection: "row",
    alignItems: "center",
  },

  textoBotao: {
    color: "#FFF",
    marginLeft: 5,
    fontWeight: "bold",
  },

  // LISTA

  lista: {
    flex: 1,
  },

  bolha: {
    marginHorizontal: 10,
    marginVertical: 5,

    padding: 12,

    borderRadius: 20,

    maxWidth: "78%",
  },

  minhaMensagem: {
    alignSelf: "flex-end",
    backgroundColor: "#4CAF50",
    borderBottomRightRadius: 5,
  },

  outraMensagem: {
    alignSelf: "flex-start",
    backgroundColor: "#6A4C93",
    borderBottomLeftRadius: 5,
  },

  bolhaEmergencia: {
    backgroundColor: "#D32F2F",
  },

  bolhaLocalizacao: {
    backgroundColor: "#4CAF50",
  },

  nomeMensagem: {
    color: "#E0E0E0",
    fontWeight: "bold",
    marginBottom: 5,
  },

  msg: {
    color: "#FFF",
    fontSize: 16,
  },

  hora: {
    fontSize: 10,
    color: "#E0E0E0",
    marginTop: 5,
    textAlign: "right",
  },

  // ÁUDIO

  audioMensagem: {
    flexDirection: "row",
    alignItems: "center",
    minWidth: 180,
  },

  audioInfo: {
    marginLeft: 10,
  },

  audioTexto: {
    color: "#FFF",
    fontWeight: "bold",
    fontSize: 16,
  },

  audioDuracao: {
    color: "#DDD",
    marginTop: 3,
  },

  // FOTO

  fotoMensagem: {
    width: 190,
    height: 130,

    backgroundColor: "#4A4A4A",

    borderRadius: 12,

    justifyContent: "center",
    alignItems: "center",
  },

  fotoTexto: {
    color: "#FFF",
    marginTop: 8,
    textAlign: "center",
  },

  // LOCALIZAÇÃO

  localizacaoMensagem: {
    minWidth: 190,
    alignItems: "center",
  },

  verMapa: {
    color: "#FFF",
    fontSize: 12,
    marginTop: 5,
  },

  // EMERGÊNCIA

  emergenciaTexto: {
    color: "#FFF",
    fontWeight: "bold",
    fontSize: 15,
    marginTop: 5,
  },

  // DOCUMENTO

  documentoMensagem: {
    flexDirection: "row",
    alignItems: "center",
  },

  // BARRA DE MENSAGEM

  inputArea: {
    flexDirection: "row",
    alignItems: "center",

    backgroundColor: "#FFFFFF",

    paddingHorizontal: 8,
    paddingTop: 7,
    paddingBottom: 7,

    minHeight: 62,

    borderTopWidth: 1,
    borderTopColor: "#EAE6EF",

    elevation: 5,

    shadowColor: "#000",

    shadowOffset: {
      width: 0,
      height: -2,
    },

    shadowOpacity: 0.10,
    shadowRadius: 4,
  },

  input: {
    flex: 1,

    marginHorizontal: 5,

    fontSize: 15,

    minHeight: 42,
    maxHeight: 75,

    backgroundColor: "#F7F4FA",

    borderRadius: 22,

    paddingHorizontal: 14,
    paddingVertical: 8,

    color: "#333",

    borderWidth: 1,
    borderColor: "#E4DDED",
  },

  // BOTÃO ENVIAR

  botaoEnviar: {
    width: 42,
    height: 42,
    borderRadius: 21,

    backgroundColor: "#6A4C93",

    justifyContent: "center",
    alignItems: "center",

    marginLeft: 2,

    elevation: 3,

    shadowColor: "#000",

    shadowOffset: {
      width: 0,
      height: 2,
    },

    shadowOpacity: 0.15,
    shadowRadius: 3,
  },

  // ÍCONES DA BARRA

  iconeBarra: {
    width: 38,
    height: 38,
    borderRadius: 19,

    justifyContent: "center",
    alignItems: "center",

    backgroundColor: "#F7F4FA",

    marginHorizontal: 2,

    borderWidth: 1,
    borderColor: "#E8E1EF",
  },

  // MICROFONE

  botaoMic: {
    width: 42,
    height: 42,
    borderRadius: 21,

    justifyContent: "center",
    alignItems: "center",

    backgroundColor: "#F1EAF7",

    marginLeft: 2,

    borderWidth: 1,
    borderColor: "#E1D5EA",
  },

  // PAINEL DE EMOJIS

  painelEmoji: {
    backgroundColor: "#FFFFFF",

    paddingHorizontal: 15,
    paddingTop: 8,
    paddingBottom: 10,

    borderTopWidth: 1,
    borderTopColor: "#EAE6EF",

    elevation: 5,
  },

  tituloEmoji: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#6A4C93",
    marginBottom: 5,
  },

  linhaEmoji: {
    flexDirection: "row",

    justifyContent: "space-between",
    alignItems: "center",

    marginVertical: 3,
  },

  emoji: {
    fontSize: 25,
    paddingHorizontal: 3,
  },

  // MODAL DE CONTATOS

  modalFundo: {
    flex: 1,

    backgroundColor: "rgba(0,0,0,0.5)",

    justifyContent: "flex-end",
  },

  modal: {
    backgroundColor: "#FFF",

    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,

    padding: 20,

    maxHeight: "80%",
  },

  modalHeader: {
    flexDirection: "row",

    justifyContent: "space-between",

    alignItems: "center",

    marginBottom: 8,
  },

  modalTitulo: {
    fontSize: 23,
    fontWeight: "bold",
    color: "#333",
  },

  subtitulo: {
    color: "#666",
    marginBottom: 15,
  },

  contatoItem: {
    flexDirection: "row",
    alignItems: "center",

    paddingVertical: 13,

    borderBottomWidth: 1,
    borderBottomColor: "#EEE",

    borderRadius: 10,

    paddingHorizontal: 5,
  },

  contatoSelecionado: {
    backgroundColor: "#F3EEFA",
  },

  avatar: {
    width: 46,
    height: 46,
    borderRadius: 24,

    backgroundColor: "#6A4C93",

    justifyContent: "center",
    alignItems: "center",
  },

  avatarTexto: {
    color: "#FFF",
    fontSize: 20,
    fontWeight: "bold",
  },

  infoContato: {
    flex: 1,
    marginLeft: 12,
  },

  nomeContato: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#333",
  },

  statusContato: {
    color: "#777",
    marginTop: 3,
  },

  // MENU DE OPÇÕES

  menuFundo: {
    flex: 1,

    backgroundColor: "rgba(0,0,0,0.2)",

    alignItems: "flex-end",

    paddingTop: 65,
    paddingRight: 10,
  },

  menuOpcoes: {
    backgroundColor: "#FFF",

    borderRadius: 12,

    width: 240,

    elevation: 5,

    paddingVertical: 5,
  },

  opcao: {
    flexDirection: "row",
    alignItems: "center",

    padding: 15,
  },

  textoOpcao: {
    fontSize: 15,
    marginLeft: 12,

    color: "#333",
  },

  // MENSAGEM FINAL

  mensagemFinal: {
    marginHorizontal: 18,
    marginTop: 12,
    marginBottom: 10,
    padding: 18,
    borderRadius: 20,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E4D8EF",
    alignItems: "center",
    elevation: 2,
    shadowColor: "#6A4C93",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.08,
    shadowRadius: 4,
  },

  mensagemFinalTitulo: {
    marginTop: 7,
    color: "#6A4C93",
    fontSize: 17,
    fontWeight: "bold",
    textAlign: "center",
  },

  mensagemFinalTexto: {
    marginTop: 5,
    color: "#666",
    fontSize: 13,
    lineHeight: 19,
    textAlign: "center",
  },

  tituloComIcone: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
  },

  // BOLINHAS DECORATIVAS DO CABEÇALHO



  bolinhaDecoracao2: {
    position: "absolute",

    width: 22,
    height: 22,

    borderRadius: 15,

    backgroundColor: "rgba(255,255,255,0.16)",

    right: 145,
    bottom: -5,
  },

  bolinhaDecoracao3: {
    position: "absolute",

    width: 12,
    height: 12,

    borderRadius: 10,

    backgroundColor: "rgba(255,255,255,0.22)",

    left: 125,
    top: 8,
  },

});