/**
 * Clase Appconfig en la que llevaremos a cabo el patron singleton
 */
export class AppConfig{

  /**
   * atributo privado consistente en un mapa de claves-valor "string" 
   */  
  private configMap: Map<string, string>;
  /**
   * método estatico que formula el primer paso del patrón singleton
   * Este metodo nos asegurará que la clase AppConfig solo se instanciará una sola vez 
   * y es un metodo propio de la clase en sí
   */
  private static appConfig: AppConfig;
  /**
   * Constructor privado (inaccesible fuera de la clase)
   */
  private constructor(){
    this.configMap = new Map<string, string>();
  }
  
  /**
   * Clase publica estática que nos asegura que solo se crea una instancia del objeto.
   * Si el objeto ya ha sido creado, en lugar de crear un nuevo objeto devuelve la referencia al objeto ya existente
   * @returns - La unica instancia que habrá en memoria del Objeto AppConfig
   */
  public static getInstance(): AppConfig{
    if(!AppConfig.appConfig){
        AppConfig.appConfig = new AppConfig();
    }
    return AppConfig.appConfig;     
  }

  /**
   * Metodo set para insertar un nuevo par clave y valor
   * @param key - Clave string a insertar
   * @param value - Valor string a insertar
   */
  set(key: string, value: string): void{
    this.configMap.set(key,value);
  }

  /**
   * Método que recibe una clave y devuelve el valor correspondiente en ese mapa
   * @param key - Clave de entrada para realizar la busqueda
   * @returns - El valor correspondiente a la clave o en su defecto Undefined
   */
  get(key:string): string | undefined{
    return this.configMap.get(key);
  }

  /**
   * Método que devuelve una COPIA del Mapa de la clase 
   * @returns - Un nuevo mapa copiado del mapa original de la clase
   */
  getAll(): Map<string, string>{
    let configMapCopy: Map<string,string> = new Map<string, string>;
    for (const [key, value] of this.configMap){
      configMapCopy.set(key,value) 
    }
    return configMapCopy;
  }

  /**
   * Método reset que en el caso de que el mapa contenga los pares ("env", "test"), limpia todos los elementos del mapa
   * en caso contrario devuelve un error 
   */
  reset(): void{
    for (const [key, value] of this.configMap){
      if (this.configMap.has("env") && this.configMap.get("env") === "test"){
        this.configMap.clear();
      } else {
        throw new Error("reset() solo está permitido en entorno de pruebas");
      }
    }
  }

  /**
   * Método que en funcion de dos perfiles predefinidos añade un conjunto de pares clave valor al mapa diferenciados
   * @param profile - perfil predefino a elegir 
   */
  loadProfile(profile: "development" | "production"): void{
    if(profile === "development"){
      this.set("apiURL", "http://localhost:3000");
      this.set("theme", "dark");
      this.set("lang", "es");
    } else if (profile === "production"){
      this.set("apiURL", "http://api.miapp.com");
      this.set("theme", "light");
      this.set("lang", "en");
    }
  }
}