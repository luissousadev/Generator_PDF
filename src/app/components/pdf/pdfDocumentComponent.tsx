import React from "react";
import { Document, Page, Text, View, StyleSheet } from "@react-pdf/renderer";
import styles from "./styles";
import { TableCell, TableCellSmall } from "./components/tableCells";
import TableBankLoan from "./components/tableBankLoan.jsx/tableBankLoan";
import { TablesCreditCard } from "./components/tablesCreditCard/tablesCreditCard";

const Table: React.FC<TableProps> = ({ children }) => (
  <View style={[styles.table, { width: "63%%", alignSelf: "flex-end" }]}>
    {children}
  </View>
);

interface TableProps {
  children: React.ReactNode;
}

// Dados fictícios para demonstração.
const datasTeste = {
  listaDadosPessoais: {
    nb: "0000000001",
    cpf: "00000000000",
    ddb: "2020-01-01",
    nome: "PESSOA FICTICIA DE EXEMPLO",
    dt_nascimento: "1960-01-01",
    idade: 60,
    sexo: "MASCULINO",
    uf: "SP",
    cidade: "CIDADE FICTICIA",
    endereco: "RUA FICTICIA, 100",
    bairro: "BAIRRO FICTICIO",
    cep: "00000000"
  },
  listaDadosBeneficio: {
    beneficio: "0000000001",
    especie: "00 - BENEFICIO FICTICIO - DADOS DE DEMONSTRACAO",
    situacao: "ATIVO",
    pensao: "NÃO",
    representanteLegal: "NÃO",
    elegivel: "SIM",
    bloqueioEmprestimo: "NÃO",
    valorMargemDisponivelRCC: 100.5,
    valorMargemDisponivel: 300.5,
    valorMargemDisponivelRMC: 100,
    basedeCalculo: 2000.5
  },
  listaDadosBancario: {
    nomeBanco: "BANCO FICTICIO",
    codigoBanco: 0,
    agencia: 1,
    cc: "0000000001",
    tipoMeioPagamento: "CONTA CORRENTE"
  },
  listaRMC: [
    {
      situacao: "Ativo",
      nomeBanco: "BANCO FICTICIO",
      valor: 100.5,
      codigoBanco: "000",
      dataInclusao: "01/01/2020",
      numeroEmprestimo: "90000001",
      limite: 1000,
      "tipo emprestimo": 76
    }
  ],
  listaEmprestimos: [
    {
      nomeBanco: "BANCO FICTICIO",
      codigoBanco: "000",
      dataAverbacao: "01/01/2020",
      numeroContrato: "8000000001",
      valorEmprestado: 1100,
      valorParcela: 51,
      qtdParcelas: 24,
      situacao: "Ativo",
      competenciaInicio: "02/2020",
      competenciaFim: "01/2022",
      tipo_emprestimo: 98
    },
    {
      nomeBanco: "BANCO FICTICIO",
      codigoBanco: "000",
      dataAverbacao: "01/01/2020",
      numeroContrato: "8000000002",
      valorEmprestado: 1200.0,
      valorParcela: 52.0,
      qtdParcelas: 24,
      situacao: "Ativo",
      competenciaInicio: "02/2020",
      competenciaFim: "01/2022",
      tipo_emprestimo: 98
    },
    {
      nomeBanco: "BANCO FICTICIO",
      codigoBanco: "000",
      dataAverbacao: "01/01/2020",
      numeroContrato: "8000000003",
      valorEmprestado: 1300.0,
      valorParcela: 53.0,
      qtdParcelas: 24,
      situacao: "Ativo",
      competenciaInicio: "02/2020",
      competenciaFim: "01/2022",
      tipo_emprestimo: 98
    },
    {
      nomeBanco: "BANCO FICTICIO",
      codigoBanco: "000",
      dataAverbacao: "01/01/2020",
      numeroContrato: "8000000004",
      valorEmprestado: 1400.0,
      valorParcela: 54.0,
      qtdParcelas: 24,
      situacao: "Ativo",
      competenciaInicio: "02/2020",
      competenciaFim: "01/2022",
      tipo_emprestimo: 98
    },
    {
      nomeBanco: "BANCO FICTICIO",
      codigoBanco: "000",
      dataAverbacao: "01/01/2020",
      numeroContrato: "8000000005",
      valorEmprestado: 1500.0,
      valorParcela: 55.0,
      qtdParcelas: 24,
      situacao: "Ativo",
      competenciaInicio: "02/2020",
      competenciaFim: "01/2022",
      tipo_emprestimo: 98
    },
    {
      nomeBanco: "BANCO FICTICIO",
      codigoBanco: "000",
      dataAverbacao: "01/01/2020",
      numeroContrato: "8000000006",
      valorEmprestado: 1600.0,
      valorParcela: 56.0,
      qtdParcelas: 24,
      situacao: "Ativo",
      competenciaInicio: "02/2020",
      competenciaFim: "01/2022",
      tipo_emprestimo: 98
    },
    {
      nomeBanco: "BANCO FICTICIO",
      codigoBanco: "000",
      dataAverbacao: "01/01/2020",
      numeroContrato: "8000000007",
      valorEmprestado: 1700.0,
      valorParcela: 57,
      qtdParcelas: 24,
      situacao: "Ativo",
      competenciaInicio: "02/2020",
      competenciaFim: "01/2022",
      tipo_emprestimo: 98
    },
    {
      nomeBanco: "BANCO FICTICIO",
      codigoBanco: "000",
      dataAverbacao: "01/01/2020",
      numeroContrato: "8000000008",
      valorEmprestado: 1800.0,
      valorParcela: 58.0,
      qtdParcelas: 24,
      situacao: "Ativo",
      competenciaInicio: "02/2020",
      competenciaFim: "01/2022",
      tipo_emprestimo: 98
    },
    {
      nomeBanco: "BANCO FICTICIO",
      codigoBanco: "000",
      dataAverbacao: "01/01/2020",
      numeroContrato: "8000000009",
      valorEmprestado: 1900.0,
      valorParcela: 59.0,
      qtdParcelas: 24,
      situacao: "Ativo",
      competenciaInicio: "02/2020",
      competenciaFim: "01/2022",
      tipo_emprestimo: 98
    }
  ]
};

const formatarValorParaReal = (valor: any) => {
  const numeroFormatado = parseFloat(valor).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
    minimumFractionDigits: 2,
  });
  return numeroFormatado;
};

const calculatePercentage35 = (valor: any) => {
  const porcentagem = 35;
  return (porcentagem / 100) * valor;
};

const calculatePercentage5 = (valor: any) => {
  const porcentagem = 5;
  return (porcentagem / 100) * valor;
};

const calculateUsedMargin = (base: any, available: any) => {
  const consignable = calculatePercentage35(base);
  const usedMargin = consignable - available;
  return usedMargin;
};

const calculateUsedMarginCard = (base: any, available: any) => {
  const consignable = calculatePercentage5(base);
  const usedMargin = consignable - available;
  return usedMargin;
};

const calculateExtrapoledMargin = (base: any, available: any) => {
  const consignable = calculatePercentage35(base);
  const usedMargin = calculateUsedMargin(base, available);
  if (usedMargin < consignable) return formatarValorParaReal(0);

  const extrapoleMargin = usedMargin - consignable;

  return formatarValorParaReal(extrapoleMargin);
};

const calculateExtrapoledMarginCard = (base: any, available: any) => {
  debugger;
  const consignable = calculatePercentage5(base);
  const usedMargin = calculateUsedMargin(consignable, available);
  if (usedMargin < consignable) return "---";

  const extrapoleMargin = usedMargin - consignable;

  return formatarValorParaReal(extrapoleMargin);
};

const MyDocument = (datas: any) => (
  <Document pageMode="fullScreen">
    <Page size="A3" style={styles.page}>
      <Text style={styles.tableTitle}> CARTÃO DE CRÉDITO</Text>
      <TablesCreditCard datas={datasTeste.listaRMC} />
      <Text style={[styles.SmallFont, { marginBottom: 40 }]}>
        *Contratos que comprometem a margem consignável
      </Text>
      <TablesCreditCard datas={datasTeste.listaRMC} />
      <Text style={styles.SmallFont}>
        *Contratos que comprometem a margem consignável
      </Text>
    </Page>
    <Page size="A3" style={styles.page}>
      <TableBankLoan datas={datasTeste.listaEmprestimos} />
      <Text style={styles.SmallFont}>
        *Contratos que comprometem a margem consignável
      </Text>
    </Page>
    <Page size="A3" style={styles.page}>
      <View style={styles.title}>
        <Text>Histórico de</Text>
        <Text>Empréstimo Consignado</Text>
      </View>
      <View style={styles.title}>
        <Text>_____________________________________</Text>
      </View>

      <View>
        <Text>{datasTeste.listaDadosPessoais.nome}</Text>
      </View>

      {/* Painel Benefícios */}
      <View style={styles.titleTablePanel}>
        <Text>Beneficio </Text>
      </View>
      <View style={styles.panelBeneficio}>
        <View style={{ width: 300, marginRight: 80, padding: "2" }}>
          <Text style={{ color: "blue", flexWrap: "nowrap" }}>
            {datasTeste.listaDadosBeneficio.especie}
          </Text>
        </View>

        <View style={styles.columnsPanel}>
          <View style={{ width: 300, marginRight: 80, padding: "2" }}>
            <Text>
              Nº Benefício:{" "}
              <Text>{datasTeste.listaDadosBeneficio.beneficio}</Text>
            </Text>
            <Text>
              Situação: <Text>{datasTeste.listaDadosBeneficio.situacao}</Text>
            </Text>
            <Text>
              Pago em: <Text>{datasTeste.listaDadosBancario.codigoBanco}</Text>{" "}
              - <Text>{datasTeste.listaDadosBancario.nomeBanco}</Text>
            </Text>
            <Text>
              Meio:{" "}
              <Text>{datasTeste.listaDadosBancario.tipoMeioPagamento}</Text>{" "}
            </Text>
            <Text>
              Agência: <Text>{datasTeste.listaDadosBancario.agencia}</Text>{" "}
            </Text>
            <Text>
              Conta Corrente: <Text>{datasTeste.listaDadosBancario.cc}</Text>
            </Text>
          </View>

          <View style={{ width: "50%" }}>
            {datasTeste.listaDadosBeneficio.representanteLegal === "NÃO" ? (
              <Text>Não possui representante legal</Text>
            ) : (
              <Text>Possui representante legal</Text>
            )}

            {datasTeste.listaDadosBeneficio.pensao === "NÃO" ? (
              <Text>Não é pensão alimentícia</Text>
            ) : (
              <Text>É pensão alimentícia</Text>
            )}

            {datasTeste.listaDadosBeneficio.bloqueioEmprestimo === "NÃO" ? (
              <Text>Liberado para empréstimo </Text>
            ) : (
              <Text>Não liberado para empréstimo </Text>
            )}

            {datasTeste.listaDadosBeneficio.elegivel === "SIM" ? (
              <Text>Elegível para empréstimos</Text>
            ) : (
              <Text>Não elegível para empréstimos</Text>
            )}
          </View>
        </View>
      </View>

      {/* Painel Resumo Financeiro */}
      <View style={styles.titleTablePanel}>
        <Text>Beneficio</Text>
      </View>

      <View style={[styles.panelEmprestimo]}>
        <View style={{ flexDirection: "row" }}>
          <Table>
            <View style={styles.tableHeader}>
              <TableCell>BASE DE CÁLCULO </TableCell>
            </View>
            <View style={styles.tableHeader}>
              <TableCell>MARGEM CONSIGNÁVEL* </TableCell>
            </View>
            <View style={styles.tableHeader}>
              <TableCell>MARGEM UTILIZADA </TableCell>
            </View>
            <View style={styles.tableHeader}>
              <TableCell>MARGEM RESERVADA** </TableCell>
            </View>
            <View style={styles.tableHeader}>
              <TableCell>MARGEM DISPONÍVEL </TableCell>
            </View>
            <View style={styles.tableHeader}>
              <TableCell>MARGEM EXTRAPOLADA** </TableCell>
            </View>
          </Table>

          <Table>
            <View style={styles.tableHeader}>
              <View
                style={{ width: 110, alignItems: "center", borderRight: 1 }}
              >
                <TableCell>EMPRÉSTIMOS </TableCell>
              </View>
              <View
                style={{ width: 110, alignContent: "center", borderRight: 1 }}
              >
                <TableCell>RMC</TableCell>
              </View>
              <View
                style={{ width: 110, alignContent: "center", borderRight: 1 }}
              >
                <TableCell>RCC</TableCell>
              </View>
            </View>
            {/**DataCells */}
            {/**EDITADA */}
            <View style={styles.tableRow}>
              <View
                style={{
                  width: 110,
                  paddingRight: 4,
                  alignContent: "center",
                  borderRight: 1,
                }}
              >
                {!!datasTeste.listaDadosBeneficio.basedeCalculo ? (
                  <TableCell>
                    {" "}
                    {formatarValorParaReal(
                      datasTeste.listaDadosBeneficio.basedeCalculo
                    )}
                  </TableCell>
                ) : (
                  <TableCell> ---</TableCell>
                )}
              </View>

              <View
                style={{
                  width: 110,
                  paddingRight: 4,
                  alignContent: "center",
                  borderRight: 1,
                }}
              >
                {!!datasTeste.listaDadosBeneficio.basedeCalculo ? (
                  <TableCell>
                    {" "}
                    {formatarValorParaReal(
                      datasTeste.listaDadosBeneficio.basedeCalculo
                    )}
                  </TableCell>
                ) : (
                  <TableCell> ---</TableCell>
                )}
              </View>

              <View
                style={{
                  width: 110,
                  paddingRight: 4,
                  alignContent: "center",
                  borderRight: 1,
                }}
              >
                {!!datasTeste.listaDadosBeneficio.basedeCalculo ? (
                  <TableCell>
                    {" "}
                    {formatarValorParaReal(
                      datasTeste.listaDadosBeneficio.basedeCalculo
                    )}
                  </TableCell>
                ) : (
                  <TableCell> ---</TableCell>
                )}
              </View>
            </View>

            <View style={styles.tableRow}>
              <View
                style={{
                  width: 110,
                  paddingRight: 4,
                  alignContent: "center",
                  borderRight: 1,
                }}
              >
                {!!datasTeste.listaDadosBeneficio.basedeCalculo ? (
                  <TableCell>
                    {" "}
                    {formatarValorParaReal(
                      calculatePercentage35(
                        datasTeste.listaDadosBeneficio.basedeCalculo
                      )
                    )}
                  </TableCell>
                ) : (
                  <TableCell> ---</TableCell>
                )}
              </View>

              <View
                style={{
                  width: 110,
                  paddingRight: 4,
                  alignContent: "center",
                  borderRight: 1,
                }}
              >
                {!!datasTeste.listaDadosBeneficio.basedeCalculo ? (
                  <TableCell>
                    {" "}
                    {formatarValorParaReal(
                      calculatePercentage5(
                        datasTeste.listaDadosBeneficio.basedeCalculo
                      )
                    )}
                  </TableCell>
                ) : (
                  <TableCell> ---</TableCell>
                )}
              </View>

              <View
                style={{
                  width: 110,
                  paddingRight: 4,
                  alignContent: "center",
                  borderRight: 1,
                }}
              >
                {!!datasTeste.listaDadosBeneficio.basedeCalculo ? (
                  <TableCell>
                    {" "}
                    {formatarValorParaReal(
                      calculatePercentage5(
                        datasTeste.listaDadosBeneficio.basedeCalculo
                      )
                    )}
                  </TableCell>
                ) : (
                  <TableCell> --- </TableCell>
                )}
              </View>
            </View>
            {/**Margem Utilizada */}
            <View style={styles.tableRow}>
              <View
                style={{
                  width: 110,
                  paddingRight: 4,
                  alignContent: "center",
                  borderRight: 1,
                }}
              >
                {!!datasTeste.listaDadosBeneficio.basedeCalculo ? (
                  <TableCell>
                    {" "}
                    {formatarValorParaReal(
                      calculateUsedMargin(
                        datasTeste.listaDadosBeneficio.basedeCalculo,
                        datasTeste.listaDadosBeneficio.valorMargemDisponivel
                      )
                    )}
                  </TableCell>
                ) : (
                  <TableCell> ---</TableCell>
                )}
              </View>

              <View
                style={{
                  width: 110,
                  paddingRight: 4,
                  alignContent: "center",
                  borderRight: 1,
                }}
              >
                {!!datasTeste.listaDadosBeneficio.basedeCalculo ? (
                  <TableCell>
                    {" "}
                    {formatarValorParaReal(
                      calculateUsedMarginCard(
                        datasTeste.listaDadosBeneficio.basedeCalculo,
                        datasTeste.listaDadosBeneficio.valorMargemDisponivelRMC
                      )
                    )}
                  </TableCell>
                ) : (
                  <TableCell> ---</TableCell>
                )}
              </View>

              <View
                style={{
                  width: 110,
                  paddingRight: 4,
                  alignContent: "center",
                  borderRight: 1,
                }}
              >
                {!!datasTeste.listaDadosBeneficio.basedeCalculo ? (
                  <TableCell>
                    {" "}
                    {formatarValorParaReal(
                      calculateUsedMarginCard(
                        datasTeste.listaDadosBeneficio.basedeCalculo,
                        datasTeste.listaDadosBeneficio.valorMargemDisponivelRCC
                      )
                    )}
                  </TableCell>
                ) : (
                  <TableCell> ---</TableCell>
                )}
              </View>
            </View>
            {/**Margem Reservada */}
            <View style={styles.tableRow}>
              <View
                style={{
                  width: 110,
                  paddingRight: 4,
                  alignContent: "center",
                  borderRight: 1,
                }}
              >
                <TableCell> {formatarValorParaReal(0)}</TableCell>
              </View>

              <View
                style={{
                  width: 110,
                  paddingRight: 4,
                  alignContent: "center",
                  borderRight: 1,
                }}
              >
                <TableCell> ---</TableCell>
              </View>

              <View
                style={{
                  width: 110,
                  paddingRight: 4,
                  alignContent: "center",
                  borderRight: 1,
                }}
              >
                <TableCell> ---</TableCell>
              </View>
            </View>
            {/**Margem Disponivel */}
            <View style={styles.tableRow}>
              <View
                style={{
                  width: 110,
                  paddingRight: 4,
                  alignContent: "center",
                  borderRight: 1,
                }}
              >
                {!!datasTeste.listaDadosBeneficio.valorMargemDisponivel ? (
                  <TableCell>
                    {" "}
                    {formatarValorParaReal(
                      datasTeste.listaDadosBeneficio.valorMargemDisponivel
                    )}
                  </TableCell>
                ) : (
                  <TableCell> ---</TableCell>
                )}
              </View>

              <View
                style={{
                  width: 110,
                  paddingRight: 4,
                  alignContent: "center",
                  borderRight: 1,
                }}
              >
                {!!datasTeste.listaDadosBeneficio.valorMargemDisponivelRMC ? (
                  <TableCell>
                    {" "}
                    {formatarValorParaReal(
                      datasTeste.listaDadosBeneficio.valorMargemDisponivelRMC
                    )}
                  </TableCell>
                ) : (
                  <TableCell> --- </TableCell>
                )}
              </View>

              <View
                style={{
                  width: 110,
                  paddingRight: 4,
                  alignContent: "center",
                  borderRight: 1,
                }}
              >
                {!!datasTeste.listaDadosBeneficio.valorMargemDisponivelRCC ? (
                  <TableCell>
                    {" "}
                    {formatarValorParaReal(
                      datasTeste.listaDadosBeneficio.valorMargemDisponivelRCC
                    )}
                  </TableCell>
                ) : (
                  <TableCell> ---</TableCell>
                )}
              </View>
            </View>
            {/**Margem Extrapolada */}
            <View style={styles.tableRow}>
              <View
                style={{
                  width: 110,
                  paddingRight: 4,
                  alignContent: "center",
                  borderRight: 1,
                }}
              >
                <TableCell>
                  {" "}
                  {calculateExtrapoledMargin(
                    datasTeste.listaDadosBeneficio.basedeCalculo,
                    datasTeste.listaDadosBeneficio.valorMargemDisponivel
                  )}
                </TableCell>
              </View>

              <View
                style={{
                  width: 110,
                  paddingRight: 4,
                  alignContent: "center",
                  borderRight: 1,
                }}
              >
                Teste
                <TableCell>
                  {calculateExtrapoledMarginCard(
                    datasTeste.listaDadosBeneficio.basedeCalculo,
                    datasTeste.listaDadosBeneficio.valorMargemDisponivelRMC
                  )}
                </TableCell>
              </View>

              <View
                style={{
                  width: 110,
                  paddingRight: 4,
                  alignContent: "center",
                  borderRight: 1,
                }}
              >
                <TableCell>
                  {calculateExtrapoledMarginCard(
                    datasTeste.listaDadosBeneficio.basedeCalculo,
                    datasTeste.listaDadosBeneficio.valorMargemDisponivelRCC
                  )}
                </TableCell>
              </View>
            </View>
          </Table>
        </View>

        <Text style={styles.SmallFont}>
          A margem consignável atual representa 45% da base de cálculo para
          empréstimos. Dessa margem, 35% é para empréstimos e 10% para cartão,
          sendo 5% para RMC e 5% para RCC.
        </Text>
        <Text style={styles.SmallFont}>
          ** O valor da margem reservada está incluído no valor da margem
          utilizada.
        </Text>
        <Text style={styles.SmallFont}>
          *** A margem extrapolada representa o valor que excedeu a margem
          disponível, que pode ocorrer em situações específicas como a redução
          da renda do benefício
        </Text>
      </View>
    </Page>
  </Document>
);

export default MyDocument;
