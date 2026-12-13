export async function onRequestGet(){
  return new Response(JSON.stringify({
    ok:true,
    model:"DOCA.1",
    version:"1.0.0",
    engine:"original neural intent classifier + authored tools"
  }),{
    headers:{
      "Content-Type":"application/json; charset=utf-8",
      "Cache-Control":"no-store"
    }
  });
}
