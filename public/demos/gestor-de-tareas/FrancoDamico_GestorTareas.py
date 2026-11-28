import csv

ARCHIVO_TAREAS = "FrancoDamicoListaTareas.csv"


def cargar_tareas():
    """Carga las tareas guardadas en el archivo CSV."""
    tareas = []

    try:
        with open(ARCHIVO_TAREAS, "r", newline="", encoding="utf-8") as archivo:
            lector = csv.DictReader(archivo)

            for fila in lector:
                titulo = fila.get("titulo", "").strip()
                descripcion = fila.get("descripcion", "").strip()
                completada = fila.get("completada", "False").strip().lower() == "true"

                if titulo:
                    tareas.append(
                        {
                            "titulo": titulo,
                            "descripcion": descripcion,
                            "completada": completada,
                        }
                    )

    except FileNotFoundError:
        # La primera vez el archivo puede no existir.
        tareas = []

    except (OSError, csv.Error) as error:
        print(f"No se pudieron cargar las tareas: {error}")

    return tareas


def guardar_tareas(tareas):
    """Guarda todas las tareas en el archivo CSV."""
    try:
        with open(ARCHIVO_TAREAS, "w", newline="", encoding="utf-8") as archivo:
            campos = ["titulo", "descripcion", "completada"]
            escritor = csv.DictWriter(archivo, fieldnames=campos)

            escritor.writeheader()
            escritor.writerows(tareas)

        return True

    except OSError as error:
        print(f"No se pudieron guardar las tareas: {error}")
        return False


def existe_tarea(tareas, titulo):
    """Comprueba si ya existe una tarea con el mismo título."""
    titulo_buscado = titulo.strip().lower()

    for tarea in tareas:
        if tarea["titulo"].strip().lower() == titulo_buscado:
            return True

    return False


def agregar_tarea(tareas):
    """Agrega una tarea nueva."""
    print("\n--- AGREGAR TAREA ---")

    titulo = input("Título: ").strip()

    if titulo == "":
        print("El título no puede estar vacío.")
        return

    if existe_tarea(tareas, titulo):
        print("Ya existe una tarea con ese título.")
        return

    descripcion = input("Descripción breve (opcional): ").strip()

    nueva_tarea = {
        "titulo": titulo,
        "descripcion": descripcion,
        "completada": False,
    }

    tareas.append(nueva_tarea)
    print("Tarea agregada correctamente.")


def obtener_pendientes(tareas):
    """Devuelve las tareas pendientes junto con su posición real."""
    pendientes = []

    for indice, tarea in enumerate(tareas):
        if not tarea["completada"]:
            pendientes.append((indice, tarea))

    return pendientes


def mostrar_tarea(numero, tarea):
    """Muestra una tarea con su estado y descripción."""
    estado = "Completada" if tarea["completada"] else "Pendiente"
    print(f"{numero}. [{estado}] {tarea['titulo']}")

    if tarea["descripcion"]:
        print(f"   Descripción: {tarea['descripcion']}")


def listar_tareas(tareas):
    """Muestra las tareas agrupadas en pendientes y completadas."""
    print("\n--- LISTA DE TAREAS ---")

    if not tareas:
        print("No hay tareas registradas.")
        return

    pendientes = [tarea for tarea in tareas if not tarea["completada"]]
    completadas = [tarea for tarea in tareas if tarea["completada"]]

    print("\nPENDIENTES")
    if pendientes:
        for numero, tarea in enumerate(pendientes, start=1):
            mostrar_tarea(numero, tarea)
    else:
        print("No hay tareas pendientes.")

    print("\nCOMPLETADAS")
    if completadas:
        for numero, tarea in enumerate(completadas, start=1):
            mostrar_tarea(numero, tarea)
    else:
        print("No hay tareas completadas.")


def pedir_opcion_numerica(mensaje, cantidad):
    """Solicita un número válido entre 1 y la cantidad indicada."""
    while True:
        entrada = input(mensaje).strip()

        try:
            opcion = int(entrada)

            if opcion == 0:
                return None

            if 1 <= opcion <= cantidad:
                return opcion

            print(f"Ingrese un número entre 1 y {cantidad}, o 0 para cancelar.")

        except ValueError:
            print("Debe ingresar un número entero válido.")


def marcar_completada(tareas):
    """Marca una tarea pendiente como completada."""
    print("\n--- MARCAR COMO COMPLETADA ---")

    pendientes = obtener_pendientes(tareas)

    if not pendientes:
        print("No hay tareas pendientes.")
        return

    for numero, (_, tarea) in enumerate(pendientes, start=1):
        mostrar_tarea(numero, tarea)

    opcion = pedir_opcion_numerica(
        "\nSeleccione una tarea (0 para cancelar): ",
        len(pendientes),
    )

    if opcion is None:
        print("Operación cancelada.")
        return

    indice_real = pendientes[opcion - 1][0]
    tareas[indice_real]["completada"] = True

    print("Tarea marcada como completada.")


def eliminar_tarea(tareas):
    """Elimina una tarea pendiente o completada."""
    print("\n--- ELIMINAR TAREA ---")

    if not tareas:
        print("No hay tareas para eliminar.")
        return

    for numero, tarea in enumerate(tareas, start=1):
        mostrar_tarea(numero, tarea)

    opcion = pedir_opcion_numerica(
        "\nSeleccione una tarea (0 para cancelar): ",
        len(tareas),
    )

    if opcion is None:
        print("Operación cancelada.")
        return

    tarea = tareas[opcion - 1]
    confirmacion = input(
        f"¿Confirma que desea eliminar '{tarea['titulo']}'? (s/n): "
    ).strip().lower()

    if confirmacion in ("s", "si", "sí"):
        eliminada = tareas.pop(opcion - 1)
        print(f"Tarea eliminada: {eliminada['titulo']}")
    else:
        print("Eliminación cancelada.")


def mostrar_resumen(tareas):
    """Muestra un resumen general de las tareas."""
    total = len(tareas)
    pendientes = 0
    completadas = 0

    for tarea in tareas:
        if tarea["completada"]:
            completadas += 1
        else:
            pendientes += 1

    print("\n--- RESUMEN ---")
    print(f"Total: {total}")
    print(f"Pendientes: {pendientes}")
    print(f"Completadas: {completadas}")


def mostrar_menu():
    """Muestra el menú principal."""
    print("\n" + "=" * 42)
    print("GESTOR DE TAREAS - FRANCO DAMICO")
    print("=" * 42)
    print("1. Agregar tarea")
    print("2. Marcar tarea como completada")
    print("3. Eliminar tarea")
    print("4. Listar tareas")
    print("5. Ver resumen")
    print("0. Guardar y salir")
    print("=" * 42)


def main():
    """Ejecuta el programa principal."""
    tareas = cargar_tareas()
    print(f"Se cargaron {len(tareas)} tarea(s).")

    while True:
        mostrar_menu()
        opcion = input("Seleccione una opción: ").strip()

        if opcion == "1":
            agregar_tarea(tareas)

        elif opcion == "2":
            marcar_completada(tareas)

        elif opcion == "3":
            eliminar_tarea(tareas)

        elif opcion == "4":
            listar_tareas(tareas)

        elif opcion == "5":
            mostrar_resumen(tareas)

        elif opcion == "0":
            if guardar_tareas(tareas):
                print(f"Tareas guardadas en '{ARCHIVO_TAREAS}'.")
            print("Programa finalizado.")
            break

        else:
            print("Opción inválida. Intente nuevamente.")


if __name__ == "__main__":
    main()
