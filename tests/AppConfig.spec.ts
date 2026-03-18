import { describe, expect, test, beforeEach } from "vitest";
import { AppConfig } from "../src/SIngleton_pe101/AppConfig.js"

describe ("Tests para patron singleton pe101", () => {
  let appConfigInstance: AppConfig;
  let appConfigInstance2: AppConfig;

  beforeEach(() => {
    appConfigInstance = AppConfig.getInstance();
    
    appConfigInstance.loadProfile("development");
    appConfigInstance.set("Clave prueba1", "valor prueba1");
    appConfigInstance2 = AppConfig.getInstance();
    appConfigInstance2.set("Clave prueba2", "valor prueba2");
    appConfigInstance2.loadProfile("production");
  })

    test("Debería ser la misma instancia", () => {
      expect(appConfigInstance).toBe(appConfigInstance2);
    })

    test("set deberia añadir correctamente un par clave-valor al mapa y get deberia poder verlo correctamente", () =>{
      expect(appConfigInstance.get("Clave prueba1")).toEqual("valor prueba1");
      expect(appConfigInstance2.get("Clave prueba1")).toEqual("valor prueba1");
      expect(appConfigInstance2.get("Clave inexistente")).toEqual(undefined);
    })

    test("getAll deberia devolver una copia del map de la clase AppConfig",() =>{
      expect(appConfigInstance.getAll()).toEqual(new Map(appConfigInstance["configMap"]));
      expect(appConfigInstance.getAll()).not.toBe(appConfigInstance["configMap"]);
    })

    test("reset deberia vaciar el mapa", () => {
      expect(() => appConfigInstance.reset()).toThrow("reset() solo está permitido en entorno de pruebas")
      appConfigInstance.set("env", "test");
      appConfigInstance.reset();
      expect(appConfigInstance.getAll()).toEqual(new Map<string,string>);
    })
})