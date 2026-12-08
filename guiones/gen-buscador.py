"""Genera guiones/2026-12-08-buscador.json: un video del BUSCADOR por cada giro (Luis lo pidió el 8 dic 2026).
3 historias que se rotan: A = el negocio pone su perfil público · B = alguien busca en internet y agenda · C = las dos.
Nombres de perfiles: inventados (nunca los de Luis ni su equipo)."""
import json, os
G = json.load(open(os.path.join(os.path.dirname(__file__), '..', 'assets', 'giros.json')))
VOCES = ['dora_brillante', 'alex_grave', 'dora_suave', 'alex_joven', 'dora_clara', 'santa_firme', 'santa_calido']
HIS = ['#fde047', '#fef08a', '#a5f3fc', '#fbcfe8', '#fde68a', '#bbf7d0', '#fed7aa']
CIUD = ['Monterrey', 'Guadalajara', 'Puebla', 'Querétaro', 'León', 'Mérida', 'Torreón', 'Chihuahua', 'Toluca', 'Aguascalientes', 'Hermosillo', 'Morelia', 'San Luis Potosí', 'Culiacán', 'Veracruz']

# giro: plural, chip, otros chips, búsqueda, negocio inventado, especialidad, quién (plural), lugar, "vacío" (pantalla y voz),
#       perfiles [nombre, especialidad, km, estrellas, opiniones], elegido, servicio, reseñas, citas, hashtags del giro, gancho (líneas en pantalla), gancho voz
D = {
 'dental': ['Dentistas', 'Consultorio dental', ['Especialista dental'], 'dentista cerca de mí', 'Clínica Dental Aurora', 'Odontología general', 'pacientes', 'consultorio',
   'Sillón dental vacío 😟', 'Huecos en tu agenda y el sillón dental vacío.',
   [['Dra. Paula Ríos', 'Odontología general', 0.8, '4.9', 41], ['Clínica Sonríe', 'Ortodoncia', 1.6, '4.8', 27], ['Dr. Iván Garza', 'Endodoncia', 2.9, '4.7', 12]], 0,
   'Limpieza dental', [['Andrea M.', 'Súper puntual y me explicó todo.'], ['Carlos T.', 'Agendé en un minuto desde el celular.']],
   '#dentista #odontologia', 'A', ['¿Este mes tienes', 'pocos pacientes?'], '¿Has notado que este mes tienes pocos pacientes?'],
 'especialista_dental': ['Especialistas dentales', 'Especialista dental', ['Consultorio dental'], 'endodoncista cerca de mí', 'Endo Centro Bahía', 'Endodoncia', 'pacientes', 'consultorio',
   'Tratamientos sin agendar 😟', 'Tratamientos que nadie agenda.',
   [['Dr. Tomás Villa', 'Endodoncia', 1.1, '4.9', 23], ['Dra. Renata Luna', 'Ortodoncia', 2.2, '4.8', 35], ['Dr. Héctor Paz', 'Periodoncia', 3.4, '4.7', 9]], 0,
   'Valoración de endodoncia', [['Lucía P.', 'Me quitó el dolor desde la primera cita.'], ['Óscar F.', 'Vi su perfil y agendé al momento.']],
   '#endodoncia #ortodoncia', 'B', ['Buscan "endodoncista"', '¿te encuentran?'], 'Alguien busca endodoncista cerca. ¿Te encuentra a ti, o a otro?'],
 'medico': ['Médicos', 'Consultorio médico', ['Medicina general'], 'médico cerca de mí', 'Consultorio Médico Alameda', 'Medicina general', 'pacientes', 'consultorio',
   'Consultorio medio vacío 😟', 'Horas libres en tu consultorio que nadie aparta.',
   [['Dr. Andrés Solís', 'Medicina general', 0.6, '4.9', 52], ['Dra. Elena Cruz', 'Pediatría', 1.9, '4.8', 30], ['Dr. Pablo Ibarra', 'Medicina interna', 2.7, '4.6', 14]], 1,
   'Consulta general', [['Rosa V.', 'Muy atenta con mi hija.'], ['Martín L.', 'Encontré cita para el mismo día.']],
   '#medico #consultorio', 'C', ['Tu consultorio,', 'en el buscador'], 'Nadie te dice dónde buscan médico tus próximos pacientes.'],
 'psicologia': ['Psicólogos', 'Psicólogo', ['Terapia'], 'psicólogo cerca de mí', 'Espacio Calma', 'Terapia individual', 'pacientes', 'consultorio',
   'Sesiones libres 😟', 'Sesiones libres en tu semana.',
   [['Psic. Laura Méndez', 'Terapia individual', 1.3, '5.0', 19], ['Psic. Diego Ortiz', 'Terapia de pareja', 2.0, '4.9', 26], ['Psic. Ana Beltrán', 'Ansiedad', 3.2, '4.8', 11]], 0,
   'Primera sesión', [['Fernanda R.', 'Me sentí escuchada desde el inicio.'], ['Jorge A.', 'Fácil agendar sin tener que llamar.']],
   '#psicologia #terapia', 'A', ['¿Huecos en tus', 'sesiones?'], '¿Tienes sesiones libres esta semana y nadie las aparta?'],
 'nutricion': ['Nutriólogos', 'Nutriólogo', ['Nutrición deportiva'], 'nutriólogo cerca de mí', 'Nutrición Vital', 'Nutrición deportiva', 'pacientes', 'consultorio',
   'Consultas libres 😟', 'Consultas libres y la báscula sin usar.',
   [['Lic. Sofía Ramos', 'Nutrición deportiva', 0.9, '4.9', 33], ['Nutri Balance', 'Control de peso', 1.7, '4.8', 21], ['Lic. Raúl Núñez', 'Nutrición clínica', 2.6, '4.7', 10]], 0,
   'Plan de alimentación', [['Daniela S.', 'Mi plan es súper fácil de seguir.'], ['Hugo M.', 'Agendé mi seguimiento en segundos.']],
   '#nutricion #nutriologo', 'B', ['Así te encuentran', 'tus pacientes'], 'Así es como te encuentran tus próximos pacientes.'],
 'salon': ['Salones de belleza', 'Salón de belleza', ['Estética'], 'salón de belleza cerca de mí', 'Estética Brillo', 'Corte y color', 'clientas', 'salón',
   'Sillas vacías 😟', 'Sillas vacías en tu salón a media semana.',
   [['Estética Brillo', 'Corte y color', 0.7, '4.9', 64], ['Salón Bella Luz', 'Alaciado', 1.5, '4.8', 38], ['Studio Rizos', 'Peinados', 2.3, '4.7', 17]], 0,
   'Corte y tinte', [['Karla G.', 'Me encantó mi color.'], ['Paola D.', 'Aparté mi cita sin mandar mensaje.']],
   '#salondebelleza #estilista', 'C', ['Que te encuentren', 'antes que a otra'], 'Tu próxima clienta ya te está buscando. ¿Te encuentra?'],
 'unas': ['Estudios de uñas', 'Estudio de uñas', ['Manicura'], 'uñas cerca de mí', 'Nails Coral', 'Uñas en gel', 'clientas', 'estudio',
   'Mesa vacía 😟', 'Tu mesa de manicura vacía a media tarde.',
   [['Nails Coral', 'Uñas en gel', 0.5, '4.9', 47], ['Studio Glam', 'Acrílico', 1.4, '4.8', 29], ['Mía Nails', 'Pedicura', 2.1, '4.7', 13]], 1,
   'Uñas en gel', [['Valeria P.', 'Diseños hermosos y puntuales.'], ['Sara N.', 'Elegí horario y listo.']],
   '#unas #nailart', 'A', ['¿Tu mesa', 'de manicura vacía?'], '¿Tu mesa de manicura se queda vacía a media tarde?'],
 'spa': ['Spas', 'Spa', ['Masajes'], 'spa cerca de mí', 'Spa Bruma', 'Masaje relajante', 'clientes', 'spa',
   'Cabinas vacías 😟', 'Cabinas vacías entre semana.',
   [['Spa Bruma', 'Masaje relajante', 1.0, '4.9', 36], ['Oasis Spa', 'Faciales', 1.8, '4.8', 22], ['Zen Cabina', 'Piedras calientes', 3.0, '4.7', 8]], 0,
   'Masaje relajante', [['Mónica L.', 'Salí nueva, súper relajada.'], ['Ricardo E.', 'Reservé desde el celular sin llamar.']],
   '#spa #masajes', 'B', ['Buscan "spa cerca"', 'y te eligen'], 'Alguien quiere relajarse hoy y busca un spa cerca.'],
 'tatuaje': ['Estudios de tatuaje', 'Estudio de tatuaje', ['Piercing'], 'estudio de tatuajes cerca de mí', 'Tinta Norte', 'Línea fina', 'clientes', 'estudio',
   'Silla libre 😟', 'La silla de tatuar libre toda la tarde.',
   [['Tinta Norte', 'Línea fina', 1.2, '4.9', 44], ['Black Lotus', 'Realismo', 2.0, '4.8', 31], ['Studio Raíz', 'Tradicional', 2.8, '4.7', 12]], 0,
   'Sesión de tatuaje', [['Iván R.', 'Quedó tal cual lo imaginé.'], ['Ale C.', 'Aparté mi sesión en un minuto.']],
   '#tattoo #tatuajes', 'C', ['Tu estudio,', 'a un toque'], 'Pon tu estudio donde la gente busca su próximo tatuaje.'],
 'canina': ['Estéticas caninas', 'Estética canina', ['Baño y corte'], 'estética canina cerca de mí', 'Patitas Felices', 'Baño y corte', 'clientes', 'estética',
   'Mesa de baño libre 😟', 'La mesa de baño sin perritos a media semana.',
   [['Patitas Felices', 'Baño y corte', 0.9, '4.9', 58], ['Guau Spa', 'Corte de raza', 1.6, '4.8', 24], ['Peludos', 'Deslanado', 2.5, '4.7', 15]], 0,
   'Baño y corte', [['Gaby T.', 'Mi perrito salió feliz y guapo.'], ['Luis R.', 'Agendé su baño sin llamar.']],
   '#esteticacanina #groomer', 'A', ['¿Pocos perritos', 'esta semana?'], '¿Pocos perritos esta semana en tu estética?'],
 'tutor': ['Tutores', 'Tutor', ['Clases'], 'clases de regularización cerca de mí', 'Aprende Fácil', 'Matemáticas', 'alumnos', 'espacio',
   'Horas sin alumnos 😟', 'Horas de clase sin alumnos.',
   [['Mtra. Clara Ruiz', 'Matemáticas', 1.0, '5.0', 18], ['Aprende Fácil', 'Inglés', 1.9, '4.9', 25], ['Mtro. Leo Vega', 'Física', 2.7, '4.8', 9]], 0,
   'Clase de matemáticas', [['Mamá de Diego', 'Mi hijo por fin entendió fracciones.'], ['Paty S.', 'Agendé la clase en segundos.']],
   '#tutorias #clasesparticulares', 'B', ['Papás buscando', 'tutor hoy'], 'Una mamá busca hoy un tutor para su hijo. ¿Te encuentra?'],
 'entrenador': ['Entrenadores', 'Entrenador', ['Personal trainer'], 'entrenador personal cerca de mí', 'Fuerza Pro', 'Entrenamiento funcional', 'clientes', 'espacio',
   'Horarios libres 😟', 'Horarios de entrenamiento sin nadie.',
   [['Coach Dani Mora', 'Funcional', 0.8, '4.9', 37], ['Fuerza Pro', 'Pesas', 1.5, '4.8', 26], ['Coach Eli Reyes', 'Box', 2.4, '4.7', 11]], 1,
   'Sesión de entrenamiento', [['Brenda O.', 'Me motiva en cada sesión.'], ['Raúl P.', 'Aparté mi horario sin escribirle.']],
   '#entrenadorpersonal #fitness', 'C', ['Te buscan para', 'entrenar hoy'], 'Pon tus horarios donde la gente busca entrenador.'],
 'consultor': ['Consultores', 'Consultor', ['Contador', 'Abogado'], 'contador cerca de mí', 'Despacho Ríos', 'Contabilidad', 'clientes', 'despacho',
   'Agenda con huecos 😟', 'Citas libres en tu despacho.',
   [['Despacho Ríos', 'Contabilidad', 1.1, '4.9', 28], ['Lic. Mara Soto', 'Derecho familiar', 2.0, '4.8', 16], ['Asesores Lince', 'Fiscal', 3.1, '4.7', 7]], 0,
   'Asesoría fiscal', [['Ernesto V.', 'Me resolvió todo en una cita.'], ['Lorena G.', 'Agendé sin llamadas.']],
   '#contador #abogado', 'A', ['¿Pocos clientes', 'en el despacho?'], '¿Has notado que este mes llegan pocos clientes a tu despacho?'],
 'barberia': ['Barberías', 'Barbería', ['Barbero'], 'barbería cerca de mí', 'Barbería El Filo', 'Corte y barba', 'clientes', 'barbería',
   'Silla de barbero vacía 😟', 'La silla de barbero vacía entre semana.',
   [['Barbería El Filo', 'Corte y barba', 0.4, '4.9', 71], ['Don Navaja', 'Fade', 1.2, '4.8', 39], ['Barber Club', 'Barba', 2.2, '4.7', 18]], 0,
   'Corte y barba', [['Mauricio R.', 'El mejor fade de la zona.'], ['Toño G.', 'Aparté mi corte sin esperar.']],
   '#barberia #barbershop', 'B', ['"Barbería cerca de mí"', '¿sales tú?'], 'Alguien escribe: barbería cerca de mí. ¿Sales tú?'],
 'veterinaria': ['Veterinarias', 'Veterinario', ['Clínica veterinaria'], 'veterinario cerca de mí', 'Vet Huellitas', 'Medicina general', 'clientes', 'veterinaria',
   'Consultas libres 😟', 'Consultas libres y la sala de espera vacía.',
   [['Vet Huellitas', 'Medicina general', 0.7, '4.9', 49], ['Dra. Nora Peña', 'Felinos', 1.6, '4.8', 23], ['Clínica Patas', 'Cirugía', 2.9, '4.7', 14]], 1,
   'Vacuna anual', [['Adriana C.', 'Trataron a mi gata con mucho cariño.'], ['Sergio B.', 'Agendé su vacuna en un minuto.']],
   '#veterinaria #mascotas', 'C', ['Los dueños', 'te están buscando'], 'Los dueños de mascotas buscan veterinario cerca. Que te encuentren a ti.'],
}
CLIENTES = ['Mariana', 'Carlos', 'Sofía', 'Jorge', 'Andrea', 'Diego', 'Fernanda', 'Ricardo', 'Valeria', 'Hugo', 'Paola', 'Iván', 'Lucía', 'Mónica', 'Óscar']
HORAS = ['10:00 am', '11:30 am', '4:00 pm', '12:30 pm', '9:00 am', '5:30 pm']
CITAS = [['9:00', 'Andrea'], ['10:00', 'Carlos'], ['12:30', 'Sofía'], ['4:00', 'Jorge'], ['5:30', 'Paola']]
LOCAL = ['#mexico', '#agendadigital', '#citasporwhatsapp', '#monterrey', '#guadalajara', '#cdmx']
AMPLIO = ['#emprendedores', '#negociosmexico', '#pymesmexico', '#emprenderenmexico', '#tipsdenegocio']

def frases(h, g, quien, lugar, busca, plural, vacioV, hookV):
    gv = plural.lower()
    if h == 'A':
        return [[hookV, 0, ''], [vacioV, 1, ''],
                [f'Registra tu {lugar} en Confirm ap y pon tu perfil público. Toma un minuto.', 2, ''],
                [f'Así, quien busque {busca} en internet te puede encontrar. Y Confirm ap hace publicidad todos los días.', 3, ''],
                ['Te eligen por cercanía o por sus estrellas, y agendan solos. La cita te cae en tu agenda.', 8, ''],
                [f'Potencializa tu {lugar}. Pruébalo siete días gratis en confirm ap punto com punto eme equis.', 9, '']]
    if h == 'B':
        return [[hookV, 0, ''], [f'Escribe en internet: {busca}. Y le sale Confirm ap.', 4, ''],
                [f'Ve los {gv} más cercanos y los mejor calificados.', 5, ''],
                ['Elige el que más le gusta y revisa sus opiniones.', 6, ''],
                ['Escoge su horario y listo: cita agendada, con confirmación por guatsap.', 7, ''],
                ['Y a ti te cae solita en tu agenda, las veinticuatro horas.', 8, ''],
                [f'No te quedes sin {quien}. Registra tu {lugar} en confirm ap punto com punto eme equis.', 9, '']]
    return [[hookV, 0, ''], ['Pones tu perfil público: tu nombre, tu giro, tu especialidad y tu ciudad.', 2, ''],
            [f'Mientras, alguien escribe en internet: {busca}.', 4, ''],
            [f'Le sale tu {lugar}, cerquita, con tus estrellas.', 5, ''],
            ['Elige su horario y agenda en segundos.', 7, ''],
            ['Y tú solo ves cómo se llena tu agenda.', 8, ''],
            ['Pruébalo siete días gratis en confirm ap punto com punto eme equis.', 9, '']]

out = []
for i, (gid, v) in enumerate(D.items()):
    (plural, chip, otros, busca, negocio, esp, quien, lugar, vacioP, vacioV, perfiles, eleg, servicio, resenas, tags, h, hook, hookV) = v
    gj = G[gid]
    if h == 'A':  # el perfil que se registra es el elegido en la lista
        perfiles = [[negocio, esp] + perfiles[0][2:]] + perfiles[1:]; eleg = 0
    elif h == 'C':
        perfiles = perfiles[:eleg] + [[negocio, esp] + perfiles[eleg][2:]] + perfiles[eleg + 1:]
    ciudad = CIUD[i % len(CIUD)]
    cliente = CLIENTES[i % len(CLIENTES)]
    citas = CITAS[i % 5:] + CITAS[:i % 5]
    hashtags = f"{AMPLIO[i % len(AMPLIO)]} {tags} {LOCAL[i % len(LOCAL)]} #confirmapp"
    linea = {'A': f'Pon tu {lugar} en el buscador de Confirmapp y que te encuentren quienes buscan "{busca}".',
             'B': f'Así te encuentran: buscan "{busca}", ven tus estrellas y agendan solos.',
             'C': f'Tu {lugar} en el buscador de Confirmapp: perfil público, opiniones y citas que caen solas.'}[h]
    out.append({
        'id': f'2026-12-08-buscador-{gid.replace("_", "-")}', 'giro': gid, 'formato': 'buscador', 'pagina': 'buscador.html',
        'voz': VOCES[i % len(VOCES)], 'velocidad': 1.1, 'gancho': ' '.join(hook),
        'texto': f'{linea}\n🔎 Agenda de citas por WhatsApp para {plural.lower()} + perfil en el buscador.\n'
                 f'💬 Comenta PRUEBA y te mando el video y el link por mensaje 📩\nPruébalo 7 días gratis 👉 confirmapp.com.mx\n{hashtags}',
        'hook': hook, 'hookHi': 1, 'ac': gj['color'], 'hi': HIS[i % len(HIS)], 'emoji': gj['emoji'], 'traje': gid,
        'frases': frases(h, gid, quien, lugar, busca, plural, vacioV, hookV),
        'x': {'giro': plural, 'giroCorto': chip, 'otros': otros, 'busca': busca, 'negocio': negocio, 'esp': esp, 'ciudad': ciudad,
              'vacio': vacioP, 'perfiles': perfiles, 'elegido': eleg, 'cliente': cliente, 'servicio': servicio, 'hora': HORAS[i % len(HORAS)],
              'resenas': resenas, 'citas': citas, 'c2': gj.get('c2', '#d3f9d8'), 'c3': gj.get('c3', '#0b7285')},
    })
json.dump(out, open(os.path.join(os.path.dirname(__file__), '2026-12-08-buscador.json'), 'w'), ensure_ascii=False, indent=1)
print(len(out), 'guiones')
