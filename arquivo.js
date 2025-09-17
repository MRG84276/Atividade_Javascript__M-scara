function mascara_telefone () {

    var tel = document.getElementById("telefone").value 
    console.log(tel)
tel=tel.slice(0,14)
console.log(tel)
document.getElementById("telefone").value=tel
tel=document.getElementById("telefone").value.slice(0,10) 
console.log(tel)
var tel_formatado = document.getElementById("telefone").value
            if (tel_formatado[0]!="(")
            {
                if(tel_formatado[0]!=undefined)
                {
                    document.getElementById("telefone").value="("+tel_formatado[0];
                }
            }

            if (tel_formatado[3]!=")")
            {
                if(tel_formatado[3]!=undefined)
                {
                    document.getElementById("telefone").value=tel_formatado.slice(0,3)+")"+tel_formatado[3]
                }
            }

            if (tel_formatado[9]!="-")
            {
                if(tel_formatado[9]!=undefined)
                {
                    document.getElementById("telefone").value=tel_formatado.slice(0,9)+"-"+tel_formatado[9]
                }
            }
        }
function mascara_cep()
        { var cep_formatado = document.getElementById("cep").value
            if (cep_formatado[2]!=".")
            {
                if (cep_formatado[2]!=undefined)
                {
                    document.getElementById("cep").value=cep_formatado.slice(0,2)+"."+cep_formatado[2];
                }
            }
        
            if (cep_formatado[6]!="-")
            {
                if(cep_formatado[6]!=undefined)
                {
                    document.getElementById("cep").value=cep_formatado.slice(0,6)+"-"+cep_formatado[6]
                }
            }

        }       
function mascara_cpf()
        { var cep_formatado = document.getElementById("cpf").value
            if (cep_formatado[3]!=".")
            {
                if (cep_formatado[3]!=undefined)
                {
                    document.getElementById("cep").value=cep_formatado.slice(0,3)+"."+cep_formatado[3];
                }
            }
        
            if (cep_formatado[6]!="-")
            {
                if(cep_formatado[6]!=undefined)
                {
                    document.getElementById("cpf").value=cep_formatado.slice(0,6)+"-"+cep_formatado[6]
                }
            }

        }  
function mascara_cnpj()
        { var cep_formatado = document.getElementById("cnpj").value
            if (cep_formatado[2]!=".")
            {
                if (cep_formatado[2]!=undefined)
                {
                    document.getElementById("cnpj").value=cep_formatado.slice(0,2)+"."+cep_formatado[2];
                }
            }
            if (cep_formatado[4]!=".")
                {
                    if (cep_formatado[4]!=undefined)
                    {
                        document.getElementById("cnpj").value=cep_formatado.slice(0,4)+"."+cep_formatado[4];
                    }
                }
        
            if (cep_formatado[12]!="-")
            {
                if(cep_formatado[12]!=undefined)
                {
                    document.getElementById("cnpj").value=cep_formatado.slice(0,12)+"-"+cep_formatado[12]
                }
            }
            if (cep_formatado[5]!="/")
                {
                    if (cep_formatado[5]!=undefined)
                    {
                        document.getElementById("cnpj").value=cep_formatado.slice(0,5)+"/"+cep_formatado[5];
                    }
                }
            
                
        }  
function mascara_codigo()
        { var cep_formatado = document.getElementById("codigo").value
            if (cep_formatado[2]!="_")
            {
                if (cep_formatado[2]!=undefined)
                {
                    document.getElementById("codigo").value=cep_formatado.slice(0,2)+"_"+cep_formatado[2];
                }
            }

            if (cep_formatado[5]!="//")
            {
                if(cep_formatado[12]!=undefined)
                {
                    document.getElementById("codigo").value=cep_formatado.slice(0,12)+"//"+cep_formatado[12]
                }
            }
            if (cep_formatado[8]!="-")
                {
                    if (cep_formatado[8]!=undefined)
                    {
                        document.getElementById("codigo").value=cep_formatado.slice(0,8)+"-"+cep_formatado[8];
                    }
                }
                if (cep_formatado[11]!=".")
                    {
                        if (cep_formatado[11]!=undefined)
                        {
                            document.getElementById("codigo").value=cep_formatado.slice(0,11)+"."+cep_formatado[11];
                        }
                    }
                    if (cep_formatado[13]!=".")
                        {
                            if (cep_formatado[13]!=undefined)
                            {
                                document.getElementById("codigo").value=cep_formatado.slice(0,13)+"."+cep_formatado[13];
                            }
                        }
            
                
        }  