(function () {
  'use strict';

  // El texto de la interfaz en español es la clave. Los datos del clan se muestran tal como se escribieron.
  const messages = {
    "Idioma": ["Language", "语言"],
    "Cancelar": ["Cancel","取消"],
    "Continuar": ["Continue","继续"],
    "Código del clan": ["Clan code","公会代码"],
    "La página se actualizará automáticamente cuando esté lista.": ["The page will refresh when the arena is ready.","维护结束后页面将自动刷新。"],
    "Estamos haciendo unos ajustes. Volvemos en un rato.": ["We’re making a few adjustments. See you soon!","我们正在进行维护，稍后见！"],
    "EN MANTENIMIENTO": ["UNDER MAINTENANCE","维护中"],
    "Si no perteneces al clan, por favor no votes.": ["Voting is for clan members only.","仅限公会成员投票。"],
    "🔒 Tu PIN protege tu identidad. No lo compartas.": ["🔒 Keep your PIN private to protect your account.","🔒 请妥善保管 PIN 码，切勿告诉他人。"],
    "← Volver": ["← Back","← 返回"],
    "Crear PIN y entrar": ["Create PIN & sign in","设置 PIN 码并登录"],
    "Mostrar u ocultar PIN": ["Show or hide PIN","显示或隐藏 PIN 码"],
    "Confirmá tu PIN": ["Confirm your PIN","确认 PIN 码"],
    "Nuevo PIN": ["New PIN","新 PIN 码"],
    "para proteger tu cuenta.": ["to protect your account.","来保护账号。"],
    "4-8 dígitos": ["4–8 digits","4 至 8 位数字"],
    "Elegí un PIN de": ["Choose a PIN with","请设置"],
    "Entrar": ["Sign in","登录"],
    "PIN de jugador": ["Player PIN","玩家 PIN 码"],
    ".": [".","。"],
    "Ingresá tu PIN para": ["Enter the PIN for","请输入以下玩家的 PIN 码"],
    "Tu nombre de jugador": ["Your player name","你的游戏昵称"],
    "para votar.": ["to vote.","即可投票。"],
    "nombre de jugador": ["player name","游戏昵称"],
    "Ingresá tu": ["Enter your","输入你的"],
    "Ingresá al clan": ["Join the arena","登录公会"],
    "Cerrar": ["Close","关闭"],
    "Ingresar al clan": ["Sign in to the clan","登录公会"],
    "Aplicar tema": ["Apply theme","应用主题"],
    "Oscuridad": ["Darkness","暗"],
    "Luz": ["Light","光"],
    "Madera": ["Wood","木"],
    "Agua": ["Water","水"],
    "Fuego": ["Fire","火"],
    "Original AXN": ["Original AXN","AXN 原版"],
    "Paleta del clan": ["Clan palette","公会配色"],
    "Clara": ["Light","浅色"],
    "Oscura": ["Dark","深色"],
    "Apariencia": ["Appearance","外观"],
    "Pausar ambiente": ["Pause effects","暂停特效"],
    "Cerrar selector de tema": ["Close theme picker","关闭主题选择器"],
    "Tema de la arena": ["Arena theme","竞技场主题"],
    "Preparando...": ["Getting ready…","准备中…"],
    "🎲 DESEMPATE POR DADOS 🎲": ["🎲 DICE TIEBREAK 🎲","🎲 掷骰决胜 🎲"],
    "Confirmar predicción": ["Confirm prediction","确认预测"],
    "Buscar personaje...": ["Search characters…","搜索角色…"],
    "Hacé una predicción por ronda. Cada acierto te da Oráculo (+10 PA). Cada tres aciertos seguidos ganás también Triple visión (+15 PA).": ["Make one prediction per round. Each correct pick earns Oracle (+10 PA). Every three in a row also earn Triple Vision (+15 PA).","每轮可预测一次。每次猜中可获得「先知」勋章（+10 PA），每连续猜中三次还可获得「三重预见」勋章（+15 PA）。"],
    "Cerrar predicción": ["Close prediction","关闭预测窗口"],
    "Predecir ganador": ["Predict the winner","预测冠军"],
    "Oráculo": ["Oracle","先知"],
    "Guardar PIN": ["Save PIN","保存 PIN 码"],
    "Confirmá nuevo PIN": ["Confirm new PIN","确认新 PIN 码"],
    "PIN actual": ["Current PIN","当前 PIN 码"],
    "Ingresá tu PIN actual y elegí uno nuevo.": ["Enter your current PIN and choose a new one.","输入当前 PIN 码并设置新 PIN 码。"],
    "🔐 Cambiar PIN": ["🔐 Change PIN","🔐 修改 PIN 码"],
    "Cambiar PIN": ["Change PIN","修改 PIN 码"],
    "Sí, cambiar": ["Switch account","确认切换"],
    "Actualmente estás como \"—\". Al cambiar, podrás ingresar con otro nombre. Tu voto y predicción (si ya hiciste) quedan registrados en el sistema. ¿Continuar?": ["Switch accounts? Your vote and prediction will stay on record.","要切换账号吗？你的投票和预测记录将会保留。"],
    "⇄ Cambiar de usuario": ["⇄ Switch account","⇄ 切换账号"],
    "Cambiar usuario": ["Switch account","切换账号"],
    "Sí, votar": ["Confirm vote","确认投票"],
    "¿Confirmas tu voto? Solo se puede votar una vez.": ["Confirm your vote? You get one vote per round.","确认投票吗？每轮只能投一票。"],
    "Confirmar voto": ["Confirm vote","确认投票"],
    "Siguiente": ["Next","下一张"],
    "Anterior": ["Previous","上一张"],
    "Cerrar ilustración": ["Close artwork","关闭原画"],
    "Ilustración del campeón": ["Champion artwork","角色原画"],
    "Las victorias del clan aparecerán aquí.": ["Clan victories will appear here.","历届冠军将在这里展示。"],
    "Salón de la fama": ["Hall of Fame","荣誉殿堂"],
    "Nadie está en la Sala de Espera.": ["No champions are on cooldown.","目前没有角色处于冷却期。"],
    "Un campeón en espera gana la ronda si reúne el apoyo de la mitad del clan. Tu rescate consume tu voto.": ["A champion on cooldown wins if half the clan backs them. A rescue uses your vote.","冷却中的角色获得至少半数公会成员的支持即可获胜。救援会消耗本轮选票。"],
    "Sala de rescate": ["Rescue room","救援室"],
    "COOLDOWN": ["COOLDOWN","冷却中"],
    "Votar": ["Vote","投票"],
    "No encontramos campeones. Probá con otro nombre.": ["No champions found. Try another name.","找不到角色，请试试其他名字。"],
    "Buscar un campeón…": ["Search champions…","搜索角色…"],
    "Buscar campeón": ["Search champions","搜索角色"],
    "45 personajes": ["45 characters","45 位角色"],
    "Campeones": ["Champions","候选角色"],
    "⇄ Cambiar usuario": ["⇄ Switch account","⇄ 切换账号"],
    "🏅 Mis medallas": ["🏅 My medals","🏅 我的勋章"],
    "Votando como": ["Voting as","当前玩家"],
    "Identidad descubierta": ["Identity revealed","身份揭晓"],
    "Confirmar respuesta": ["Confirm guess","确认答案"],
    "¿A quién reconocés?": ["Who do you recognize?","你认出谁了？"],
    "Dar un lengüetazo": ["Give it a lick","舔一下"],
    "Reintentar conexión": ["Reconnect","重新连接"],
    "Ingresar para jugar": ["Sign in to play","登录后挑战"],
    "0 % limpio": ["0% cleared","已清除 0%"],
    "0 pasadas": ["0 licks","已舔 0 次"],
    "Retrato cubierto de glaseado blanco": ["Portrait behind a white glaze","被白色涂层遮住的立绘"],
    "Cerrar misterio": ["Close mystery","关闭神秘吉祥物挑战"],
    "¿Quién está en la sombra?": ["Who’s in the shadows?","藏在暗处的是谁？"],
    "Misterio de la ronda": ["Mystery Mascot","神秘吉祥物"],
    "Una vez por ronda": ["Once per round","每轮一次"],
    "Jugar al misterio": ["Play now","开始挑战"],
    "Huele a CUM~... ¿Adivinás quién es?": ["Smells like CUM~... Who could it be?","闻起来像精液呢～猜猜是谁？"],
    "Desafío de ronda": ["Round challenge","本轮挑战"],
    "📊 Ver resumen": ["📊 Show results","📊 查看结果"],
    "📸 Compartir resumen completo": ["📸 Share full results","📸 分享完整结果"],
    "📊 Resultados finales": ["📊 Final results","📊 最终结果"],
    "Ocultar resumen": ["Hide results","收起结果"],
    "Podés recorrer los retratos. Para votar, abrí este archivo en un navegador con JavaScript activado.": ["You can browse the artwork. To vote, open this file in a browser with JavaScript enabled.","你可以浏览立绘。如需投票，请用启用 JavaScript 的浏览器打开此文件。"],
    "Participación pendiente": ["Waiting for player count","正在获取参与人数"],
    "Sincronizando…": ["Syncing…","同步中…"],
    "Estado de la ronda": ["Round status","本轮状态"],
    "⇄ Cambiar": ["⇄ Switch","⇄ 切换"],
    "Cambiar de usuario": ["Switch account","切换账号"],
    "Votando como:": ["Voting as","当前玩家"],
    "Logro secreto desbloqueado": ["Secret achievement unlocked","隐藏成就已解锁"],
    "Siguiente portada": ["Next cover","下一组封面"],
    "Pausar portada": ["Pause slideshow","暂停轮播"],
    "Ver campeones": ["View champions","查看候选角色"],
    "Elegí la próxima mascota del clan.": ["Choose the clan’s next mascot.","选出公会的下一位吉祥物。"],
    "CAMPEÓN.": ["CHAMPION.","投上一票"],
    "VOTÁ POR TU": ["VOTE FOR YOUR","为你的冠军"],
    "Mi perfil": ["My profile","我的资料"],
    "Ingresar": ["Sign in","登录"],
    "Tema": ["Theme","主题"],
    "Instalar app": ["Install app","安装应用"],
    "WOOFIA XXL · Arena del clan": ["WOOFIA XXL · Clan Arena","WOOFIA XXL · 公会竞技场"],
    "Este usuario ya tiene PIN. Volvé e ingresá con tu clave.": ["This account already has a PIN. Go back and sign in.","该账号已设置 PIN 码，请返回登录。"],
    "El PIN actual cambió. Volvé a ingresar.": ["Your PIN changed. Sign in again.","PIN 码已更改，请重新登录。"],
    "El nombre debe tener al menos 2 caracteres.": ["Use at least 2 characters for your name.","昵称至少需要 2 个字符。"],
    "El nombre contiene caracteres no válidos.": ["Use at least two Latin letters, numbers, hyphens or underscores.","昵称至少要包含两个拉丁字母、数字、连字符或下划线。"],
    "Necesitás conexión con la ronda para ingresar.": ["Connect to the round to sign in.","请连接到本轮活动后再登录。"],
    "Verificando...": ["Checking…","验证中…"],
    "Bienvenido de vuelta, <strong>": ["Welcome back, <strong>","欢迎回来，<strong>"],
    "</strong>. Por seguridad, ahora necesitás <strong>crear un PIN</strong> (4-8 dígitos) para proteger tu cuenta.": ["</strong>. Please <strong>create a 4–8 digit PIN</strong> to protect your account.","</strong>。请<strong>设置 4 至 8 位数字的 PIN 码</strong>来保护账号。"],
    "¡Hola, <strong>": ["Hi, <strong>","你好，<strong>"],
    "</strong>! Elegí un <strong>PIN de 4-8 dígitos</strong> para proteger tu cuenta y votar.": ["</strong>! Choose a <strong>4–8 digit PIN</strong> to secure your account and vote.","</strong>！请设置<strong>4 至 8 位数字的 PIN 码</strong>来保护账号并参与投票。"],
    "Error:": ["Error —","出错了"],
    "El PIN debe tener entre 4 y 8 dígitos numéricos.": ["Use 4–8 digits for your PIN.","PIN 码应为 4 至 8 位数字。"],
    "PIN incorrecto.": ["Incorrect PIN.","PIN 码错误。"],
    "Los PINs no coinciden.": ["The PINs don’t match.","两次输入的 PIN 码不一致。"],
    "Creando...": ["Creating account…","正在创建账号…"],
    "Bienvenido,": ["Welcome,","欢迎，"],
    ". Ya votaste — podés ver la votación pero no votar de nuevo.": [". Your vote is in. You can still browse the arena.","。你已投票，可以继续浏览竞技场。"],
    "¡Bienvenido,": ["Welcome,","欢迎，"],
    "Sesión cerrada. Ingresa el nuevo usuario.": ["Signed out. Enter another player name.","已退出登录。请输入其他玩家昵称。"],
    "usuario actual": ["current player","当前玩家"],
    "Actualmente estás como \"": ["You’re signed in as “","当前登录的玩家是“"],
    "\". Al cambiar, podrás ingresar con otro nombre. Tu voto y predicción (si ya hiciste) quedan registrados en el sistema. ¿Continuar?": ["”. Switch accounts? Your vote and prediction will stay on record.","”。确定切换账号吗？投票和预测记录将会保留。"],
    "No se pudo consultar el PIN.": ["Couldn’t check your PIN.","无法验证 PIN 码。"],
    "🔐 Crear PIN": ["🔐 Create PIN","🔐 设置 PIN 码"],
    "Aún no tenés PIN. Elegí uno para proteger tu cuenta.": ["Choose a PIN to protect your account.","请设置 PIN 码来保护账号。"],
    "PIN actual inválido (4-8 dígitos numéricos).": ["Enter your current PIN using 4–8 digits.","当前 PIN 码应为 4 至 8 位数字。"],
    "PIN actual incorrecto.": ["Incorrect current PIN.","当前 PIN 码错误。"],
    "El nuevo PIN debe tener entre 4 y 8 dígitos numéricos.": ["Use 4–8 digits for your new PIN.","新 PIN 码应为 4 至 8 位数字。"],
    "Los PINs nuevos no coinciden.": ["The new PINs don’t match.","两次输入的新 PIN 码不一致。"],
    "Guardando...": ["Saving…","保存中…"],
    "🔐 PIN actualizado.": ["🔐 PIN updated.","🔐 PIN 码已更新。"],
    "🔐 PIN creado correctamente.": ["🔐 PIN created.","🔐 PIN 码已设置。"],
    "Ampliar": ["Enlarge","放大"],
    "Ronda cerrada": ["Round closed","本轮已结束"],
    "Ya usaste tu voto en rescate": ["Used for rescue","已用于救援"],
    "✓ Tu voto": ["✓ Your vote","✓ 你的选择"],
    "Ya votaste por otro": ["Voted elsewhere","已投给其他角色"],
    "<div class=\"cd-empty\">Nadie está en la Sala de Espera.</div>": ["<div class=\"cd-empty\">No champions are on cooldown.</div>","<div class=\"cd-empty\">目前没有角色处于冷却期。</div>"],
    "Rescatar": ["Rescue","救援"],
    "✓ Tu rescate": ["✓ Your rescue","✓ 你已救援"],
    "Ya usaste tu rescate": ["Rescue used","已使用救援"],
    "Ya usaste tu voto": ["Vote used","本轮已投票"],
    "⏳ 0d 0h 0m 0s": ["⏳ 0d 0h 0m 0s","⏳ 0天 0时 0分 0秒"],
    "¿Confirmas tu voto por \"": ["Vote for “","确定投给“"],
    "\"? Solo se puede votar una vez. Si votas aquí, ya no podrás rescatar a nadie.": ["”? This uses your only vote this round, including your chance to rescue.","”吗？每轮仅有一票，投票后将无法救援其他角色。"],
    "¿Usar tu voto de rescate en \"": ["Use your vote to rescue “","确定救援“"],
    "\"? El rescate usa tu único voto de la ronda.": ["”? You have one vote per round.","”吗？救援会消耗本轮唯一的选票。"],
    "🔥 Sí, rescatar": ["🔥 Confirm rescue","🔥 确认救援"],
    "Voto registrado": ["Vote recorded","投票成功"],
    "Rescate registrado": ["Rescue recorded","救援成功"],
    "Predicción guardada": ["Prediction saved","预测已保存"],
    "Debes ingresar con tu usuario y PIN para votar.": ["Sign in with your player name and PIN to vote.","请使用昵称和 PIN 码登录后再投票。"],
    "La votación ya está cerrada.": ["Voting has closed.","投票已结束。"],
    "Ya usaste tu voto en rescate.": ["You used your vote for a rescue.","你已将选票用于救援。"],
    "Ese personaje está en cooldown.": ["That champion is on cooldown.","该角色仍在冷却中。"],
    "🔧 MODO PRUEBAS LOCAL — el mantenimiento sigue activo para los demás usuarios": ["🔧 Local preview — maintenance is still on for other players","🔧 本地预览中，其他玩家仍处于维护模式"],
    "La ronda todavía no respondió. Podés explorar la galería o volver a intentarlo.": ["No response yet. Browse the gallery or try again.","本轮暂未响应。你可以先浏览立绘或重试。"],
    "Todavía no hay una ronda configurada.": ["No round has been set up yet.","尚未设置本轮活动。"],
    "Empezó una nueva ronda.": ["A new round has started.","新一轮开始了。"],
    "Firebase no permitió leer la ronda. Revisá el acceso a la base de datos.": ["Couldn’t load this round. Check database permissions.","无法载入本轮数据，请检查数据库权限。"],
    "Participación sin sincronizar": ["Player count unavailable","参与人数暂不可用"],
    "Consultando participación…": ["Checking player count…","正在获取参与人数…"],
    "de": ["of","/"],
    "participantes": ["players","人参与"],
    "Todavía no hay victorias registradas.": ["No wins recorded yet.","暂无获胜记录。"],
    "<span class=\"chart-badge resc\">🔥 GANADOR</span>": ["<span class=\"chart-badge resc\">🔥 WINNER</span>","<span class=\"chart-badge resc\">🔥 冠军</span>"],
    "<span class=\"chart-badge\">👑 GANADOR</span>": ["<span class=\"chart-badge\">👑 WINNER</span>","<span class=\"chart-badge\">👑 冠军</span>"],
    "<span class=\"chart-badge tie\">⚖️ EMPATE</span>": ["<span class=\"chart-badge tie\">⚖️ TIE</span>","<span class=\"chart-badge tie\">⚖️ 平票</span>"],
    "No se pudo generar la imagen": ["Couldn’t create the image","无法生成图片"],
    "Compartido con éxito 📸": ["Shared successfully 📸","分享成功 📸"],
    "¡Imagen descargada! 📸": ["Image downloaded! 📸","图片已下载！📸"],
    "Preparando imagen…": ["Preparing image…","正在生成图片…"],
    "GANADOR POR RESCATE": ["RESCUE WINNER","救援获胜"],
    "GANADOR POR DESEMPATE": ["TIEBREAK WINNER","加赛获胜"],
    "GANADOR DE LA RONDA": ["ROUND WINNER","本轮冠军"],
    "Campeón de WOOFIA XXL": ["WOOFIA XXL Champion","WOOFIA XXL 冠军"],
    "ganó la ronda.": ["won this round.","赢得了本轮比赛。"],
    "No se pudo exportar la imagen.": ["Couldn’t export the image.","无法导出图片。"],
    "⏳ Generando...": ["⏳ Generating…","⏳ 生成中…"],
    "No hay datos": ["No data","暂无数据"],
    "📊 RESULTADOS FINALES": ["📊 FINAL RESULTS","📊 最终结果"],
    "🔥 Ganador:": ["🔥 Rescue winner","🔥 救援冠军"],
    "🎲 Ganador por dados:": ["🎲 Tiebreak winner","🎲 掷骰冠军"],
    "🏆 Ganador:": ["🏆 Winner","🏆 冠军"],
    "Votación cerrada": ["Voting closed","投票已结束"],
    "Resultados de WOOFIA XXL": ["WOOFIA XXL Results","WOOFIA XXL 投票结果"],
    "Resumen de la votación": ["Voting summary","投票汇总"],
    "No se pudo generar el resumen:": ["Couldn’t generate results —","无法生成结果"],
    "error desconocido": ["unknown error","未知错误"],
    "Debes ingresar con tu usuario y PIN para poder predecir.": ["Sign in with your player name and PIN to make a prediction.","请使用昵称和 PIN 码登录后再预测。"],
    "La votación ya está cerrada. No puedes predecir.": ["Voting has closed. Predictions are locked.","投票已结束，预测已锁定。"],
    "Ya predijiste en esta ronda.": ["You’ve already made a prediction this round.","你已在本轮做出预测。"],
    "Guardando…": ["Saving…","保存中…"],
    "Ingresá para elegir": ["Sign in to pick","登录后预测"],
    "¡Acertaste!": ["You got it!","猜对了！"],
    "Sin acierto": ["Missed it","未猜中"],
    "Registrada": ["Saved","已记录"],
    "Tu predicción": ["Your prediction","你的预测"],
    "Líder": ["Leader","会长"],
    "Líder del clan": ["Clan leader","公会会长"],
    "Sublíder": ["Deputy","副会长"],
    "Sublíder del clan": ["Deputy clan leader","公会副会长"],
    "Primer voto": ["First vote","首票"],
    "Rescatista (": ["Rescuer (","救援者（"],
    "El que más rescates ha emitido": ["Most rescues made","累计救援次数最多"],
    "Oráculo x": ["Oracle ×","先知 ×"],
    "Logro secreto del misterio": ["Secret mystery achievement","神秘吉祥物隐藏成就"],
    "Ronda": ["Round","第"],
    "Tirando dados...": ["Rolling the dice…","掷骰中…"],
    "gana la ronda!": ["wins the round!","赢得本轮！"],
    "Empate en tirada:": ["Tied roll —","掷骰平局"],
    ". Nueva ronda...": [". Rolling again…","。再次掷骰…"],
    "🎲 RESULTADO FINAL 🎲": ["🎲 FINAL RESULT 🎲","🎲 最终结果 🎲"],
    "🏆 ¡Ganador:": ["🏆 Winner","🏆 冠军"],
    "Campeón de la ronda": ["Round champion","本轮冠军"],
    "Recuento en curso": ["Counting votes","计票中"],
    "Compartir galardón": ["Share award","分享奖杯"],
    "Rescate completado": ["Rescue complete","救援成功"],
    "Ganó el desempate": ["Won the tiebreak","加赛获胜"],
    "Elección del clan": ["Clan’s choice","公会之选"],
    "Modo de pruebas activo en esta pestaña.": ["Preview enabled in this tab.","已在此标签页开启预览。"],
    "Modo de pruebas desactivado.": ["Preview disabled.","预览已关闭。"],
    "No se pudo comprobar la sesión. Volvé a conectar.": ["Couldn’t verify your session. Please reconnect.","无法验证登录状态，请重新连接。"],
    "Días": ["Days","天"],
    "Horas": ["Hours","时"],
    "Min": ["Min","分"],
    "Seg": ["Sec","秒"],
    "Ganador por rescate": ["Rescue winner","救援冠军"],
    "Ganador por desempate": ["Tiebreak winner","加赛冠军"],
    "Ganador de la ronda": ["Round winner","本轮冠军"],
    "Ronda sin sincronizar": ["Round out of sync","本轮尚未同步"],
    "Conectando con la ronda…": ["Connecting to the round…","正在连接本轮活动…"],
    "Ronda abierta · Sin fecha límite": ["Voting open · No deadline","投票进行中 · 无截止时间"],
    "Fin de la ronda": ["Round ends","本轮结束"],
    "Cierre de votación": ["Voting ends in","投票倒计时"],
    "Resuelto · Ronda cerrada": ["Solved · Round closed","已猜中 · 本轮已结束"],
    "Misterio resuelto": ["Mystery solved","已猜中"],
    "Volvé mañana": ["Try tomorrow","明天再试"],
    "Seguir investigando": ["Keep investigating","继续调查"],
    "Medalla obtenida ·": ["Medal earned ·","获得勋章 ·"],
    "¿Cuál de los tres finalistas es?": ["Which of the final three is it?","最后三位中，哪位是他？"],
    "Elegí un personaje…": ["Choose a character…","选择一个角色…"],
    "Tu reserva ·": ["Your licks ·","剩余次数 ·"],
    "de Admin": ["from Admin","管理员赠送"],
    "Pasadas completadas": ["All done","已全部完成"],
    "Reserva agotada": ["Out of licks","次数已用完"],
    "Dar otra pasada": ["Lick again","再舔一下"],
    "· descartado": ["· ruled out","· 已排除"],
    "Identidad revelada": ["Identity revealed","身份揭晓"],
    "Misterio anterior ·": ["Previous mascot ·","上一轮吉祥物 ·"],
    "Retrato de": ["Portrait of","角色立绘"],
    "Vidrio cubierto de glaseado blanco.": ["Portrait behind a white glaze.","白色涂层遮住的立绘。"],
    "pasadas.": ["licks.","次舔舐。"],
    "Esperando los datos de la ronda.": ["Waiting for the round to load.","正在等待本轮数据。"],
    "Ingresá con tu cuenta del clan para jugar.": ["Sign in with your clan account to play.","请登录公会账号后再挑战。"],
    "No se pudo leer tu progreso.": ["Couldn’t load your progress.","无法读取你的进度。"],
    "Sin conexión. Volvé a conectarte para jugar.": ["You’re offline. Reconnect to play.","网络已断开，请重新连接后再挑战。"],
    "Consultando tu progreso…": ["Loading your progress…","正在读取进度…"],
    "La ronda está cerrada. Tu progreso queda guardado.": ["The round has ended. Your progress is saved.","本轮已结束，进度已保存。"],
    "Completaste las cinco pasadas extra de esta ronda.": ["You’ve used all five extra licks this round.","本轮额外的五次舔舐已全部完成。"],
    "Identidad descubierta. Podés seguir usando tu reserva con este personaje.": ["Mystery solved. You can keep using your licks on him.","身份已揭晓。你还可以继续舔他。"],
    "Hoy no acertaste. Podés volver a responder mañana.": ["That’s a miss. Try another name tomorrow.","猜错了，明天再试试其他名字吧。"],
    "El vidrio está limpio. Otra pasada usa un lengüetazo de tu reserva. Podés responder ahora.": ["The glass is clear. Another lick costs one charge. You can guess now.","玻璃已经干净了。再舔一次会消耗一次储备，现在就可以回答。"],
    "El vidrio está limpio. Podés responder ahora.": ["The glass is clear. Make your guess!","玻璃已经干净了，猜猜他是谁！"],
    "Mañana se renueva tu lengüetazo. Hoy todavía podés responder.": ["Come back tomorrow for more licks. You can still guess today.","明天登录可补充次数。今天仍可回答。"],
    "Podés responder aunque todavía no hayas usado la reserva.": ["You can guess even before your first lick.","还没舔过也可以直接猜。"],
    "Ingresá de nuevo para jugar.": ["Sign in again to play.","请重新登录后再挑战。"],
    "Cambió la ronda. Abrí el nuevo misterio.": ["The round changed. Open the new mystery.","轮次已更新，请打开新的挑战。"],
    "La ronda ya se cerró.": ["This round has ended.","本轮已结束。"],
    "La arena está en mantenimiento.": ["The arena is under maintenance.","竞技场正在维护中。"],
    "Empezó otro día. Volvé a confirmar.": ["It’s a new day. Please confirm again.","新的一天开始了，请重新确认。"],
    "El progreso cambió. Revisá tu reserva antes de dar otra pasada.": ["Your progress changed. Check your balance before licking again.","进度已更新，再舔之前请查看剩余次数。"],
    "Uff… rico~. Se te nota el entusiasmo, eh.": ["Mmm… nice~. Someone’s eager, huh?","唔……真舒服～你还挺热情嘛。"],
    "Unff… sí que te gusta lamer. Y no lo digo por el helado~": ["Unff… you really like licking. And I don’t mean ice cream~","嗯……你还真爱舔啊。我说的可不是冰淇淋哦～"],
    "Sabés que hay otros lados que también se pueden lamer… para practicar, obvio~": ["You know, there are other places you could lick… just for practice, of course~","其实还有别的地方可以舔……当然，只是为了练习啦～"],
    "¿Y si mezclamos saliva? Es por ciencia, no por vicio~": ["Wanna swap spit? For science, obviously~","要不要交换一下口水？当然是为了科学研究啦～"],
    "Eres insaciable… Te otorgo el logro ‘Boyfriend’ con CUM~ y beca para seguir practicando de rodillas… digo, en el podio.": ["You’re insatiable… You’ve earned the BoyFriend achievement, with CUM~ and a scholarship to keep practicing on your knees… I mean, on the podium.","你真是贪得无厌……授予你「BoyFriend」成就，附赠精液～再给你一份奖学金，让你继续跪着练习……我是说，在领奖台上。"],
    "Ya resolviste este misterio.": ["You’ve already solved this mystery.","你已经猜中本轮角色了。"],
    "Ya usaste tu reserva. Volvé mañana.": ["You’re out of licks. Come back tomorrow.","次数已用完，明天再来吧。"],
    "Ya completaste las pasadas extra de esta ronda.": ["You’ve used all your extra licks this round.","本轮额外次数已用完。"],
    "Elegí un personaje de la lista.": ["Choose a character from the list.","请从列表中选择一个角色。"],
    "Mañana podés volver a responder.": ["You can guess again tomorrow.","明天可以再次作答。"],
    "Ya descartaste a ese personaje en esta ronda.": ["You already ruled out that character this round.","本轮已排除该角色。"],
    "Logro Obtenido": ["Achievement unlocked","成就已解锁"],
    "En verdad que te gusta lamer mis patitas~": ["You really love licking my paws, don’t you~","你真的很喜欢舔我的爪爪呢～"],
    "Y dime.. a que sabe el CUM invisible?~": ["So… what does invisible CUM taste like?~","说说看……隐形的精液是什么味道呀？～"],
    "Así que te gusta lamer CUM~": ["So you like licking CUM~","原来你喜欢舔精液呀～"],
    "pasada": ["lick","次"],
    "pasadas": ["licks","次"],
    "% limpio": ["% cleared","% 已清除"],
    "¿Te animás a romper el hielo con la lengua?": ["Dare to break the ice with your tongue?","敢用舌头来破冰吗？"],
    "Ese vidrio pide un lengüetazo. ¿Quién se atreve?": ["That glass is begging for a lick. Who’s up for it?","这块玻璃正等着被舔呢。谁敢来？"],
    "Acercate un poquito. El primer movimiento es tuyo.": ["Come a little closer. You make the first move.","再靠近一点。这次你先来。"],
    "¿Te quedaste con ganas de seguir lamiendo a este macho? Mañana te espera acá.": ["Still want another taste of him? He’ll be right here tomorrow.","还想再舔舔他？明天他还在这里等你。"],
    "Guardate esas ganas para mañana. Él sabe esperarte.": ["Save that appetite for tomorrow. He can wait.","把这份渴望留到明天吧。他愿意等你。"],
    "Por hoy lo dejaste con la intriga. Mañana tienen otra cita.": ["You’ve kept him guessing today. You two have a date tomorrow.","今天就先吊吊他的胃口。明天你们还有个约会。"],
    "Todavía te queda lengua para otra pasada. ¿Seguís o te la jugás?": ["Your tongue’s got another lick in it. Keep going or take a guess?","舌头还能再来一下。继续舔，还是直接猜？"],
    "Ese vidrio aguanta otra pasada. ¿Y vos?": ["The glass can take another lick. Can you?","玻璃还能再来一下。你呢？"],
    "Te guardaste un lengüetazo. Qué lindo momento para usarlo.": ["You saved a lick. Now’s a lovely time to use it.","你还留了一次机会。现在用正合适。"],
    "Quedan tres. Si te quedaste con ganas, mañana podés limpiar más.": ["Three left. Come back tomorrow to clear a little more.","还剩三位。明天可以再清掉一点。"],
    "Podés decir su nombre hoy o seguir lamiendo mañana.": ["Say his name today or keep licking tomorrow.","今天说出他的名字，或者明天接着舔。"],
    "Llegaste a los tres finalistas. Mañana ese vidrio vuelve a ser tuyo.": ["You’re down to three. That glass is all yours tomorrow.","只剩三位了。明天这块玻璃就归你啦。"],
    "Ya quedó impecable. Ahora decime su nombre.": ["All clean. Now tell me his name.","全干净了。现在告诉我他的名字吧。"],
    "A esta altura ya hay confianza. ¿Cómo se llama?": ["You two must be close by now. What’s his name?","你们已经很熟了吧。他叫什么？"],
    "Lo tenés frente a vos. ¿Te animás a decir su nombre?": ["He’s right in front of you. Dare to say his name?","他就在你眼前。敢说出他的名字吗？"],
    "Ese nombre no era. Mañana tenés revancha, si te animás.": ["Wrong name. Think you can do better tomorrow?","名字不对。敢不敢明天再试？"],
    "Te hiciste desear. Volvé mañana a probar con otro nombre.": ["Playing hard to get? Come back tomorrow and try another name.","故意吊人胃口吗？明天换个名字试试吧。"],
    "Hoy te dejó con la duda. Mañana podés volver a jugártela.": ["He’s left you wondering. Take another shot tomorrow.","他今天让你猜不透。明天再试一次吧。"],
    "Lo tenías en la punta de la lengua.": ["It was on the tip of your tongue.","答案就在你的舌尖上。"],
    "Con que ya se conocían… Bien jugado.": ["So you two have met… Well played.","原来你们早就认识……猜得漂亮。"],
    "Te acordaste de su nombre. Eso suma puntos.": ["You remembered his name. That earns you points.","你记得他的名字。加分！"],
    "Reproducir ambiente": ["Resume effects","继续播放特效"],
    "Se guarda en este navegador.": ["Saved in this browser.","设置将保存在此浏览器中。"],
    "Sin conexión para guardar en tu perfil.": ["Reconnect to save to your profile.","请联网后再保存到个人资料。"],
    "No se pudo leer el tema de tu perfil.": ["Couldn’t load your saved theme.","无法读取已保存的主题。"],
    "Consultando tu perfil…": ["Loading profile…","正在读取个人资料…"],
    "Se guarda en tu perfil del clan.": ["Saved to your clan profile.","设置将保存在公会个人资料中。"],
    "Guardando en tu perfil…": ["Saving to your profile…","正在保存到个人资料…"],
    "No se pudo guardar. Volvé a intentarlo.": ["Couldn’t save. Try again.","保存失败，请重试。"],
    "Reproducir portada": ["Resume slideshow","继续轮播"],
    "Tus medallas aparecerán aquí.": ["Your medals will appear here.","获得的勋章将在这里展示。"],
    "Reintentar": ["Retry","重试"],
    "Sin conexión con la ronda. Podés recorrer los campeones mientras se restablece.": ["Disconnected. You can browse champions while we reconnect.","连接已断开，重新连接期间仍可浏览角色。"],
    "Reintentando la conexión con la ronda…": ["Reconnecting to the round…","正在重新连接本轮活动…"],
    "Sin conexión con la ronda. Volvé a intentar.": ["You’re offline. Reconnect and try again.","网络已断开，请重新连接后再试。"],
    "Se interrumpió la conexión al solicitar turno.": ["Connection lost while waiting for your turn.","排队时连接中断。"],
    "La ronda está ocupada. Volvé a intentar.": ["The round is busy. Please try again.","当前操作较多，请重试。"],
    "Se interrumpió la conexión.": ["Connection lost.","连接中断。"],
    "Se interrumpió la conexión. Revisá el estado de la ronda.": ["Connection lost. Check the round before trying again.","连接中断。请先查看本轮状态再重试。"],
    "Elección inválida.": ["Invalid selection.","选择无效。"],
    "La ronda cambió o ya está cerrada.": ["This round has changed or ended.","本轮已变更或结束。"],
    "Ingresá con tu nombre y PIN.": ["Sign in with your name and PIN.","请使用昵称和 PIN 码登录。"],
    "Ya registraste una predicción en esta ronda.": ["You already made a prediction this round.","本轮已提交预测。"],
    "Ya usaste tu voto en esta ronda.": ["You already used your vote this round.","本轮选票已用完。"],
    "El estado del campeón cambió. Revisá la sala de rescate.": ["The champion’s status changed. Check the rescue room.","角色状态已变化，请查看救援室。"],
    "<h2>Instalar WOOFIA XXL</h2><p>En Safari, abrí Compartir, elegí Agregar a inicio y confirmá en Agregar.</p><form method=\"dialog\"><button>Cerrar</button></form>": ["<h2>Install WOOFIA XXL</h2><p>In Safari, tap Share, choose Add to Home Screen and tap Add.</p><form method=\"dialog\"><button>Close</button></form>","<h2>安装 WOOFIA XXL</h2><p>在 Safari 中轻点“分享”，选择“添加到主屏幕”，再轻点“添加”。</p><form method=\"dialog\"><button>关闭</button></form>"],
    "Hay una nueva versión de WOOFIA XXL.": ["A new version of WOOFIA XXL is available.","WOOFIA XXL 有新版本。"],
    "Actualizar": ["Update","更新"],
    "EN COOLDOWN": ["ON COOLDOWN","冷却中"],
    "calculando...": ["calculating…","计算中…"],
    "rescates": ["rescues","次救援"],
    "SALVAR": ["RESCUE","救援"],
    "¡EMPATE DETECTADO!": ["IT’S A TIE!","平票！"],
    "están igualados con": ["are tied at","各得"],
    "con": ["with","各得"],
    "votos cada uno.": ["votes each.","票。"],
    "El ganador se decidirá por": ["The winner will be decided by a","将通过"],
    "lanzamiento de dados": ["dice roll","掷骰子决定胜者"],
    "¡No te lo pierdas!": ["Don’t miss it!","别错过！"],
    "Desempate automático en vivo para todo el clan": ["Live tiebreak for the whole clan","全公会同步观看掷骰决胜"],
    "Programando desempate por dados...": ["Setting up the dice roll…","正在准备掷骰…"],
    "Personaje": ["Character","角色"],
    "Personajes": ["Characters","角色"]
  };
  const picker = document.getElementById('arenaLanguage');
  const params$1 = new URLSearchParams(location.search);
  let lang = 'es';
  if (picker) {
    const explicit = params$1.get('lang');
    let saved;
    try { saved = localStorage.getItem('woofia_language'); } catch {}
    const requested = explicit || saved;
    if (['en','zh','es'].includes(requested)) lang = requested;
  }

  function local(es, en, zh) {
    return lang === 'zh' ? zh : lang === 'en' ? en : es;
  }

  function tr(text) {
    if (lang === 'es') return text;
    const key = text.trim();
    if (!Object.hasOwn(messages,key)) return text;
    return text.replace(key, messages[key][lang === 'en' ? 0 : 1]);
  }

  function quantity(count, one, many, chinese) {
    if (lang === 'zh') return count + ' ' + chinese;
    return count + ' ' + (count === 1 ? one : many);
  }

  if (picker) {
    document.documentElement.lang = lang === 'zh' ? 'zh-Hans' : lang;
    picker.value = lang;
    picker.addEventListener('change', () => {
      const url = new URL(location.href);
      url.searchParams.delete('reset');
      try {
        localStorage.setItem('woofia_language', picker.value);
        url.searchParams.delete('lang');
      } catch { url.searchParams.set('lang', picker.value); }
      if (url.href === location.href) location.reload();
      else location.replace(url.href);
    });
    if (lang !== 'es') {
      document.title = tr(document.title);
      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      while (walker.nextNode()) {
        const node = walker.currentNode;
        if (node.parentElement.matches('script,style,option,noscript')) continue;
        const translated = tr(node.data);
        if (translated !== node.data) node.data = translated;
      }
      for (const attr of ['aria-label','placeholder','title']) {
        for (const el of document.querySelectorAll('['+attr+']')) el.setAttribute(attr,tr(el.getAttribute(attr)));
      }
      document.querySelector('meta[name=description]').content = local('',
        'Vote for the next AXCEND LATAM clan mascot. One vote per player. Results at the end of the round.',
        '为 AXCEND LATAM 公会选出下一位吉祥物。每人一票，投票结束后公布结果。');
    }
  }

  /**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */

  /**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
  const stringToByteArray$1$1 = function (str) {
      // TODO(user): Use native implementations if/when available
      const out = [];
      let p = 0;
      for (let i = 0; i < str.length; i++) {
          let c = str.charCodeAt(i);
          if (c < 128) {
              out[p++] = c;
          }
          else if (c < 2048) {
              out[p++] = (c >> 6) | 192;
              out[p++] = (c & 63) | 128;
          }
          else if ((c & 0xfc00) === 0xd800 &&
              i + 1 < str.length &&
              (str.charCodeAt(i + 1) & 0xfc00) === 0xdc00) {
              // Surrogate Pair
              c = 0x10000 + ((c & 0x03ff) << 10) + (str.charCodeAt(++i) & 0x03ff);
              out[p++] = (c >> 18) | 240;
              out[p++] = ((c >> 12) & 63) | 128;
              out[p++] = ((c >> 6) & 63) | 128;
              out[p++] = (c & 63) | 128;
          }
          else {
              out[p++] = (c >> 12) | 224;
              out[p++] = ((c >> 6) & 63) | 128;
              out[p++] = (c & 63) | 128;
          }
      }
      return out;
  };
  /**
   * Turns an array of numbers into the string given by the concatenation of the
   * characters to which the numbers correspond.
   * @param bytes Array of numbers representing characters.
   * @return Stringification of the array.
   */
  const byteArrayToString = function (bytes) {
      // TODO(user): Use native implementations if/when available
      const out = [];
      let pos = 0, c = 0;
      while (pos < bytes.length) {
          const c1 = bytes[pos++];
          if (c1 < 128) {
              out[c++] = String.fromCharCode(c1);
          }
          else if (c1 > 191 && c1 < 224) {
              const c2 = bytes[pos++];
              out[c++] = String.fromCharCode(((c1 & 31) << 6) | (c2 & 63));
          }
          else if (c1 > 239 && c1 < 365) {
              // Surrogate Pair
              const c2 = bytes[pos++];
              const c3 = bytes[pos++];
              const c4 = bytes[pos++];
              const u = (((c1 & 7) << 18) | ((c2 & 63) << 12) | ((c3 & 63) << 6) | (c4 & 63)) -
                  0x10000;
              out[c++] = String.fromCharCode(0xd800 + (u >> 10));
              out[c++] = String.fromCharCode(0xdc00 + (u & 1023));
          }
          else {
              const c2 = bytes[pos++];
              const c3 = bytes[pos++];
              out[c++] = String.fromCharCode(((c1 & 15) << 12) | ((c2 & 63) << 6) | (c3 & 63));
          }
      }
      return out.join('');
  };
  // We define it as an object literal instead of a class because a class compiled down to es5 can't
  // be treeshaked. https://github.com/rollup/rollup/issues/1691
  // Static lookup maps, lazily populated by init_()
  const base64 = {
      /**
       * Maps bytes to characters.
       */
      byteToCharMap_: null,
      /**
       * Maps characters to bytes.
       */
      charToByteMap_: null,
      /**
       * Maps bytes to websafe characters.
       * @private
       */
      byteToCharMapWebSafe_: null,
      /**
       * Maps websafe characters to bytes.
       * @private
       */
      charToByteMapWebSafe_: null,
      /**
       * Our default alphabet, shared between
       * ENCODED_VALS and ENCODED_VALS_WEBSAFE
       */
      ENCODED_VALS_BASE: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ' + 'abcdefghijklmnopqrstuvwxyz' + '0123456789',
      /**
       * Our default alphabet. Value 64 (=) is special; it means "nothing."
       */
      get ENCODED_VALS() {
          return this.ENCODED_VALS_BASE + '+/=';
      },
      /**
       * Our websafe alphabet.
       */
      get ENCODED_VALS_WEBSAFE() {
          return this.ENCODED_VALS_BASE + '-_.';
      },
      /**
       * Whether this browser supports the atob and btoa functions. This extension
       * started at Mozilla but is now implemented by many browsers. We use the
       * ASSUME_* variables to avoid pulling in the full useragent detection library
       * but still allowing the standard per-browser compilations.
       *
       */
      HAS_NATIVE_SUPPORT: typeof atob === 'function',
      /**
       * Base64-encode an array of bytes.
       *
       * @param input An array of bytes (numbers with
       *     value in [0, 255]) to encode.
       * @param webSafe Boolean indicating we should use the
       *     alternative alphabet.
       * @return The base64 encoded string.
       */
      encodeByteArray(input, webSafe) {
          if (!Array.isArray(input)) {
              throw Error('encodeByteArray takes an array as a parameter');
          }
          this.init_();
          const byteToCharMap = webSafe
              ? this.byteToCharMapWebSafe_
              : this.byteToCharMap_;
          const output = [];
          for (let i = 0; i < input.length; i += 3) {
              const byte1 = input[i];
              const haveByte2 = i + 1 < input.length;
              const byte2 = haveByte2 ? input[i + 1] : 0;
              const haveByte3 = i + 2 < input.length;
              const byte3 = haveByte3 ? input[i + 2] : 0;
              const outByte1 = byte1 >> 2;
              const outByte2 = ((byte1 & 0x03) << 4) | (byte2 >> 4);
              let outByte3 = ((byte2 & 0x0f) << 2) | (byte3 >> 6);
              let outByte4 = byte3 & 0x3f;
              if (!haveByte3) {
                  outByte4 = 64;
                  if (!haveByte2) {
                      outByte3 = 64;
                  }
              }
              output.push(byteToCharMap[outByte1], byteToCharMap[outByte2], byteToCharMap[outByte3], byteToCharMap[outByte4]);
          }
          return output.join('');
      },
      /**
       * Base64-encode a string.
       *
       * @param input A string to encode.
       * @param webSafe If true, we should use the
       *     alternative alphabet.
       * @return The base64 encoded string.
       */
      encodeString(input, webSafe) {
          // Shortcut for Mozilla browsers that implement
          // a native base64 encoder in the form of "btoa/atob"
          if (this.HAS_NATIVE_SUPPORT && !webSafe) {
              return btoa(input);
          }
          return this.encodeByteArray(stringToByteArray$1$1(input), webSafe);
      },
      /**
       * Base64-decode a string.
       *
       * @param input to decode.
       * @param webSafe True if we should use the
       *     alternative alphabet.
       * @return string representing the decoded value.
       */
      decodeString(input, webSafe) {
          // Shortcut for Mozilla browsers that implement
          // a native base64 encoder in the form of "btoa/atob"
          if (this.HAS_NATIVE_SUPPORT && !webSafe) {
              return atob(input);
          }
          return byteArrayToString(this.decodeStringToByteArray(input, webSafe));
      },
      /**
       * Base64-decode a string.
       *
       * In base-64 decoding, groups of four characters are converted into three
       * bytes.  If the encoder did not apply padding, the input length may not
       * be a multiple of 4.
       *
       * In this case, the last group will have fewer than 4 characters, and
       * padding will be inferred.  If the group has one or two characters, it decodes
       * to one byte.  If the group has three characters, it decodes to two bytes.
       *
       * @param input Input to decode.
       * @param webSafe True if we should use the web-safe alphabet.
       * @return bytes representing the decoded value.
       */
      decodeStringToByteArray(input, webSafe) {
          this.init_();
          const charToByteMap = webSafe
              ? this.charToByteMapWebSafe_
              : this.charToByteMap_;
          const output = [];
          for (let i = 0; i < input.length;) {
              const byte1 = charToByteMap[input.charAt(i++)];
              const haveByte2 = i < input.length;
              const byte2 = haveByte2 ? charToByteMap[input.charAt(i)] : 0;
              ++i;
              const haveByte3 = i < input.length;
              const byte3 = haveByte3 ? charToByteMap[input.charAt(i)] : 64;
              ++i;
              const haveByte4 = i < input.length;
              const byte4 = haveByte4 ? charToByteMap[input.charAt(i)] : 64;
              ++i;
              if (byte1 == null || byte2 == null || byte3 == null || byte4 == null) {
                  throw new DecodeBase64StringError$1();
              }
              const outByte1 = (byte1 << 2) | (byte2 >> 4);
              output.push(outByte1);
              if (byte3 !== 64) {
                  const outByte2 = ((byte2 << 4) & 0xf0) | (byte3 >> 2);
                  output.push(outByte2);
                  if (byte4 !== 64) {
                      const outByte3 = ((byte3 << 6) & 0xc0) | byte4;
                      output.push(outByte3);
                  }
              }
          }
          return output;
      },
      /**
       * Lazy static initialization function. Called before
       * accessing any of the static map variables.
       * @private
       */
      init_() {
          if (!this.byteToCharMap_) {
              this.byteToCharMap_ = {};
              this.charToByteMap_ = {};
              this.byteToCharMapWebSafe_ = {};
              this.charToByteMapWebSafe_ = {};
              // We want quick mappings back and forth, so we precompute two maps.
              for (let i = 0; i < this.ENCODED_VALS.length; i++) {
                  this.byteToCharMap_[i] = this.ENCODED_VALS.charAt(i);
                  this.charToByteMap_[this.byteToCharMap_[i]] = i;
                  this.byteToCharMapWebSafe_[i] = this.ENCODED_VALS_WEBSAFE.charAt(i);
                  this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[i]] = i;
                  // Be forgiving when decoding and correctly decode both encodings.
                  if (i >= this.ENCODED_VALS_BASE.length) {
                      this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(i)] = i;
                      this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(i)] = i;
                  }
              }
          }
      }
  };
  /**
   * An error encountered while decoding base64 string.
   */
  class DecodeBase64StringError$1 extends Error {
      constructor() {
          super(...arguments);
          this.name = 'DecodeBase64StringError';
      }
  }
  /**
   * URL-safe base64 encoding
   */
  const base64Encode$1 = function (str) {
      const utf8Bytes = stringToByteArray$1$1(str);
      return base64.encodeByteArray(utf8Bytes, true);
  };
  /**
   * URL-safe base64 encoding (without "." padding in the end).
   * e.g. Used in JSON Web Token (JWT) parts.
   */
  const base64urlEncodeWithoutPadding$1 = function (str) {
      // Use base64url encoding and remove padding in the end (dot characters).
      return base64Encode$1(str).replace(/\./g, '');
  };
  /**
   * URL-safe base64 decoding
   *
   * NOTE: DO NOT use the global atob() function - it does NOT support the
   * base64Url variant encoding.
   *
   * @param str To be decoded
   * @return Decoded result, if possible
   */
  const base64Decode$1 = function (str) {
      try {
          return base64.decodeString(str, true);
      }
      catch (e) {
          console.error('base64Decode failed: ', e);
      }
      return null;
  };

  /**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
  /**
   * Polyfill for `globalThis` object.
   * @returns the `globalThis` object for the given environment.
   * @public
   */
  function getGlobal() {
      if (typeof self !== 'undefined') {
          return self;
      }
      if (typeof window !== 'undefined') {
          return window;
      }
      if (typeof global !== 'undefined') {
          return global;
      }
      throw new Error('Unable to locate global object.');
  }

  /**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
  const getDefaultsFromGlobal$1 = () => getGlobal().__FIREBASE_DEFAULTS__;
  /**
   * Attempt to read defaults from a JSON string provided to
   * process(.)env(.)__FIREBASE_DEFAULTS__ or a JSON file whose path is in
   * process(.)env(.)__FIREBASE_DEFAULTS_PATH__
   * The dots are in parens because certain compilers (Vite?) cannot
   * handle seeing that variable in comments.
   * See https://github.com/firebase/firebase-js-sdk/issues/6838
   */
  const getDefaultsFromEnvVariable = () => {
      if (typeof process === 'undefined' || typeof process.env === 'undefined') {
          return;
      }
      const defaultsJsonString = process.env.__FIREBASE_DEFAULTS__;
      if (defaultsJsonString) {
          return JSON.parse(defaultsJsonString);
      }
  };
  const getDefaultsFromCookie = () => {
      if (typeof document === 'undefined') {
          return;
      }
      let match;
      try {
          match = document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/);
      }
      catch (e) {
          // Some environments such as Angular Universal SSR have a
          // `document` object but error on accessing `document.cookie`.
          return;
      }
      const decoded = match && base64Decode$1(match[1]);
      return decoded && JSON.parse(decoded);
  };
  /**
   * Get the __FIREBASE_DEFAULTS__ object. It checks in order:
   * (1) if such an object exists as a property of `globalThis`
   * (2) if such an object was provided on a shell environment variable
   * (3) if such an object exists in a cookie
   * @public
   */
  const getDefaults$1 = () => {
      try {
          return (getDefaultsFromGlobal$1() ||
              getDefaultsFromEnvVariable() ||
              getDefaultsFromCookie());
      }
      catch (e) {
          /**
           * Catch-all for being unable to get __FIREBASE_DEFAULTS__ due
           * to any environment case we have not accounted for. Log to
           * info instead of swallowing so we can find these unknown cases
           * and add paths for them if needed.
           */
          console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${e}`);
          return;
      }
  };
  /**
   * Returns Firebase app config stored in the __FIREBASE_DEFAULTS__ object.
   * @public
   */
  const getDefaultAppConfig = () => { var _a; return (_a = getDefaults$1()) === null || _a === void 0 ? void 0 : _a.config; };

  /**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
  class Deferred$1 {
      constructor() {
          this.reject = () => { };
          this.resolve = () => { };
          this.promise = new Promise((resolve, reject) => {
              this.resolve = resolve;
              this.reject = reject;
          });
      }
      /**
       * Our API internals are not promiseified and cannot because our callback APIs have subtle expectations around
       * invoking promises inline, which Promises are forbidden to do. This method accepts an optional node-style callback
       * and returns a node-style callback which will resolve or reject the Deferred's promise.
       */
      wrapCallback(callback) {
          return (error, value) => {
              if (error) {
                  this.reject(error);
              }
              else {
                  this.resolve(value);
              }
              if (typeof callback === 'function') {
                  // Attaching noop handler just in case developer wasn't expecting
                  // promises
                  this.promise.catch(() => { });
                  // Some of our callbacks don't expect a value and our own tests
                  // assert that the parameter length is 1
                  if (callback.length === 1) {
                      callback(error);
                  }
                  else {
                      callback(error, value);
                  }
              }
          };
      }
  }
  /**
   * This method checks if indexedDB is supported by current browser/service worker context
   * @return true if indexedDB is supported by current browser/service worker context
   */
  function isIndexedDBAvailable() {
      try {
          return typeof indexedDB === 'object';
      }
      catch (e) {
          return false;
      }
  }
  /**
   * This method validates browser/sw context for indexedDB by opening a dummy indexedDB database and reject
   * if errors occur during the database open operation.
   *
   * @throws exception if current browser/sw context can't run idb.open (ex: Safari iframe, Firefox
   * private browsing)
   */
  function validateIndexedDBOpenable() {
      return new Promise((resolve, reject) => {
          try {
              let preExist = true;
              const DB_CHECK_NAME = 'validate-browser-context-for-indexeddb-analytics-module';
              const request = self.indexedDB.open(DB_CHECK_NAME);
              request.onsuccess = () => {
                  request.result.close();
                  // delete database only when it doesn't pre-exist
                  if (!preExist) {
                      self.indexedDB.deleteDatabase(DB_CHECK_NAME);
                  }
                  resolve(true);
              };
              request.onupgradeneeded = () => {
                  preExist = false;
              };
              request.onerror = () => {
                  var _a;
                  reject(((_a = request.error) === null || _a === void 0 ? void 0 : _a.message) || '');
              };
          }
          catch (error) {
              reject(error);
          }
      });
  }

  /**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
  /**
   * @fileoverview Standardized Firebase Error.
   *
   * Usage:
   *
   *   // Typescript string literals for type-safe codes
   *   type Err =
   *     'unknown' |
   *     'object-not-found'
   *     ;
   *
   *   // Closure enum for type-safe error codes
   *   // at-enum {string}
   *   var Err = {
   *     UNKNOWN: 'unknown',
   *     OBJECT_NOT_FOUND: 'object-not-found',
   *   }
   *
   *   let errors: Map<Err, string> = {
   *     'generic-error': "Unknown error",
   *     'file-not-found': "Could not find file: {$file}",
   *   };
   *
   *   // Type-safe function - must pass a valid error code as param.
   *   let error = new ErrorFactory<Err>('service', 'Service', errors);
   *
   *   ...
   *   throw error.create(Err.GENERIC);
   *   ...
   *   throw error.create(Err.FILE_NOT_FOUND, {'file': fileName});
   *   ...
   *   // Service: Could not file file: foo.txt (service/file-not-found).
   *
   *   catch (e) {
   *     assert(e.message === "Could not find file: foo.txt.");
   *     if ((e as FirebaseError)?.code === 'service/file-not-found') {
   *       console.log("Could not read file: " + e['file']);
   *     }
   *   }
   */
  const ERROR_NAME = 'FirebaseError';
  // Based on code from:
  // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error#Custom_Error_Types
  class FirebaseError extends Error {
      constructor(
      /** The error code for this error. */
      code, message, 
      /** Custom data for this error. */
      customData) {
          super(message);
          this.code = code;
          this.customData = customData;
          /** The custom name for all FirebaseErrors. */
          this.name = ERROR_NAME;
          // Fix For ES5
          // https://github.com/Microsoft/TypeScript-wiki/blob/master/Breaking-Changes.md#extending-built-ins-like-error-array-and-map-may-no-longer-work
          Object.setPrototypeOf(this, FirebaseError.prototype);
          // Maintains proper stack trace for where our error was thrown.
          // Only available on V8.
          if (Error.captureStackTrace) {
              Error.captureStackTrace(this, ErrorFactory.prototype.create);
          }
      }
  }
  class ErrorFactory {
      constructor(service, serviceName, errors) {
          this.service = service;
          this.serviceName = serviceName;
          this.errors = errors;
      }
      create(code, ...data) {
          const customData = data[0] || {};
          const fullCode = `${this.service}/${code}`;
          const template = this.errors[code];
          const message = template ? replaceTemplate(template, customData) : 'Error';
          // Service Name: Error message (service/code).
          const fullMessage = `${this.serviceName}: ${message} (${fullCode}).`;
          const error = new FirebaseError(fullCode, fullMessage, customData);
          return error;
      }
  }
  function replaceTemplate(template, data) {
      return template.replace(PATTERN, (_, key) => {
          const value = data[key];
          return value != null ? String(value) : `<${key}?>`;
      });
  }
  const PATTERN = /\{\$([^}]+)}/g;
  /**
   * Deep equal two objects. Support Arrays and Objects.
   */
  function deepEqual(a, b) {
      if (a === b) {
          return true;
      }
      const aKeys = Object.keys(a);
      const bKeys = Object.keys(b);
      for (const k of aKeys) {
          if (!bKeys.includes(k)) {
              return false;
          }
          const aProp = a[k];
          const bProp = b[k];
          if (isObject(aProp) && isObject(bProp)) {
              if (!deepEqual(aProp, bProp)) {
                  return false;
              }
          }
          else if (aProp !== bProp) {
              return false;
          }
      }
      for (const k of bKeys) {
          if (!aKeys.includes(k)) {
              return false;
          }
      }
      return true;
  }
  function isObject(thing) {
      return thing !== null && typeof thing === 'object';
  }

  /**
   * Component for service name T, e.g. `auth`, `auth-internal`
   */
  class Component$1 {
      /**
       *
       * @param name The public service name, e.g. app, auth, firestore, database
       * @param instanceFactory Service factory responsible for creating the public interface
       * @param type whether the service provided by the component is public or private
       */
      constructor(name, instanceFactory, type) {
          this.name = name;
          this.instanceFactory = instanceFactory;
          this.type = type;
          this.multipleInstances = false;
          /**
           * Properties to be added to the service namespace
           */
          this.serviceProps = {};
          this.instantiationMode = "LAZY" /* InstantiationMode.LAZY */;
          this.onInstanceCreated = null;
      }
      setInstantiationMode(mode) {
          this.instantiationMode = mode;
          return this;
      }
      setMultipleInstances(multipleInstances) {
          this.multipleInstances = multipleInstances;
          return this;
      }
      setServiceProps(props) {
          this.serviceProps = props;
          return this;
      }
      setInstanceCreatedCallback(callback) {
          this.onInstanceCreated = callback;
          return this;
      }
  }

  /**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
  const DEFAULT_ENTRY_NAME$1 = '[DEFAULT]';

  /**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
  /**
   * Provider for instance for service name T, e.g. 'auth', 'auth-internal'
   * NameServiceMapping[T] is an alias for the type of the instance
   */
  class Provider {
      constructor(name, container) {
          this.name = name;
          this.container = container;
          this.component = null;
          this.instances = new Map();
          this.instancesDeferred = new Map();
          this.instancesOptions = new Map();
          this.onInitCallbacks = new Map();
      }
      /**
       * @param identifier A provider can provide mulitple instances of a service
       * if this.component.multipleInstances is true.
       */
      get(identifier) {
          // if multipleInstances is not supported, use the default name
          const normalizedIdentifier = this.normalizeInstanceIdentifier(identifier);
          if (!this.instancesDeferred.has(normalizedIdentifier)) {
              const deferred = new Deferred$1();
              this.instancesDeferred.set(normalizedIdentifier, deferred);
              if (this.isInitialized(normalizedIdentifier) ||
                  this.shouldAutoInitialize()) {
                  // initialize the service if it can be auto-initialized
                  try {
                      const instance = this.getOrInitializeService({
                          instanceIdentifier: normalizedIdentifier
                      });
                      if (instance) {
                          deferred.resolve(instance);
                      }
                  }
                  catch (e) {
                      // when the instance factory throws an exception during get(), it should not cause
                      // a fatal error. We just return the unresolved promise in this case.
                  }
              }
          }
          return this.instancesDeferred.get(normalizedIdentifier).promise;
      }
      getImmediate(options) {
          var _a;
          // if multipleInstances is not supported, use the default name
          const normalizedIdentifier = this.normalizeInstanceIdentifier(options === null || options === void 0 ? void 0 : options.identifier);
          const optional = (_a = options === null || options === void 0 ? void 0 : options.optional) !== null && _a !== void 0 ? _a : false;
          if (this.isInitialized(normalizedIdentifier) ||
              this.shouldAutoInitialize()) {
              try {
                  return this.getOrInitializeService({
                      instanceIdentifier: normalizedIdentifier
                  });
              }
              catch (e) {
                  if (optional) {
                      return null;
                  }
                  else {
                      throw e;
                  }
              }
          }
          else {
              // In case a component is not initialized and should/can not be auto-initialized at the moment, return null if the optional flag is set, or throw
              if (optional) {
                  return null;
              }
              else {
                  throw Error(`Service ${this.name} is not available`);
              }
          }
      }
      getComponent() {
          return this.component;
      }
      setComponent(component) {
          if (component.name !== this.name) {
              throw Error(`Mismatching Component ${component.name} for Provider ${this.name}.`);
          }
          if (this.component) {
              throw Error(`Component for ${this.name} has already been provided`);
          }
          this.component = component;
          // return early without attempting to initialize the component if the component requires explicit initialization (calling `Provider.initialize()`)
          if (!this.shouldAutoInitialize()) {
              return;
          }
          // if the service is eager, initialize the default instance
          if (isComponentEager(component)) {
              try {
                  this.getOrInitializeService({ instanceIdentifier: DEFAULT_ENTRY_NAME$1 });
              }
              catch (e) {
                  // when the instance factory for an eager Component throws an exception during the eager
                  // initialization, it should not cause a fatal error.
                  // TODO: Investigate if we need to make it configurable, because some component may want to cause
                  // a fatal error in this case?
              }
          }
          // Create service instances for the pending promises and resolve them
          // NOTE: if this.multipleInstances is false, only the default instance will be created
          // and all promises with resolve with it regardless of the identifier.
          for (const [instanceIdentifier, instanceDeferred] of this.instancesDeferred.entries()) {
              const normalizedIdentifier = this.normalizeInstanceIdentifier(instanceIdentifier);
              try {
                  // `getOrInitializeService()` should always return a valid instance since a component is guaranteed. use ! to make typescript happy.
                  const instance = this.getOrInitializeService({
                      instanceIdentifier: normalizedIdentifier
                  });
                  instanceDeferred.resolve(instance);
              }
              catch (e) {
                  // when the instance factory throws an exception, it should not cause
                  // a fatal error. We just leave the promise unresolved.
              }
          }
      }
      clearInstance(identifier = DEFAULT_ENTRY_NAME$1) {
          this.instancesDeferred.delete(identifier);
          this.instancesOptions.delete(identifier);
          this.instances.delete(identifier);
      }
      // app.delete() will call this method on every provider to delete the services
      // TODO: should we mark the provider as deleted?
      async delete() {
          const services = Array.from(this.instances.values());
          await Promise.all([
              ...services
                  .filter(service => 'INTERNAL' in service) // legacy services
                  // eslint-disable-next-line @typescript-eslint/no-explicit-any
                  .map(service => service.INTERNAL.delete()),
              ...services
                  .filter(service => '_delete' in service) // modularized services
                  // eslint-disable-next-line @typescript-eslint/no-explicit-any
                  .map(service => service._delete())
          ]);
      }
      isComponentSet() {
          return this.component != null;
      }
      isInitialized(identifier = DEFAULT_ENTRY_NAME$1) {
          return this.instances.has(identifier);
      }
      getOptions(identifier = DEFAULT_ENTRY_NAME$1) {
          return this.instancesOptions.get(identifier) || {};
      }
      initialize(opts = {}) {
          const { options = {} } = opts;
          const normalizedIdentifier = this.normalizeInstanceIdentifier(opts.instanceIdentifier);
          if (this.isInitialized(normalizedIdentifier)) {
              throw Error(`${this.name}(${normalizedIdentifier}) has already been initialized`);
          }
          if (!this.isComponentSet()) {
              throw Error(`Component ${this.name} has not been registered yet`);
          }
          const instance = this.getOrInitializeService({
              instanceIdentifier: normalizedIdentifier,
              options
          });
          // resolve any pending promise waiting for the service instance
          for (const [instanceIdentifier, instanceDeferred] of this.instancesDeferred.entries()) {
              const normalizedDeferredIdentifier = this.normalizeInstanceIdentifier(instanceIdentifier);
              if (normalizedIdentifier === normalizedDeferredIdentifier) {
                  instanceDeferred.resolve(instance);
              }
          }
          return instance;
      }
      /**
       *
       * @param callback - a function that will be invoked  after the provider has been initialized by calling provider.initialize().
       * The function is invoked SYNCHRONOUSLY, so it should not execute any longrunning tasks in order to not block the program.
       *
       * @param identifier An optional instance identifier
       * @returns a function to unregister the callback
       */
      onInit(callback, identifier) {
          var _a;
          const normalizedIdentifier = this.normalizeInstanceIdentifier(identifier);
          const existingCallbacks = (_a = this.onInitCallbacks.get(normalizedIdentifier)) !== null && _a !== void 0 ? _a : new Set();
          existingCallbacks.add(callback);
          this.onInitCallbacks.set(normalizedIdentifier, existingCallbacks);
          const existingInstance = this.instances.get(normalizedIdentifier);
          if (existingInstance) {
              callback(existingInstance, normalizedIdentifier);
          }
          return () => {
              existingCallbacks.delete(callback);
          };
      }
      /**
       * Invoke onInit callbacks synchronously
       * @param instance the service instance`
       */
      invokeOnInitCallbacks(instance, identifier) {
          const callbacks = this.onInitCallbacks.get(identifier);
          if (!callbacks) {
              return;
          }
          for (const callback of callbacks) {
              try {
                  callback(instance, identifier);
              }
              catch (_a) {
                  // ignore errors in the onInit callback
              }
          }
      }
      getOrInitializeService({ instanceIdentifier, options = {} }) {
          let instance = this.instances.get(instanceIdentifier);
          if (!instance && this.component) {
              instance = this.component.instanceFactory(this.container, {
                  instanceIdentifier: normalizeIdentifierForFactory(instanceIdentifier),
                  options
              });
              this.instances.set(instanceIdentifier, instance);
              this.instancesOptions.set(instanceIdentifier, options);
              /**
               * Invoke onInit listeners.
               * Note this.component.onInstanceCreated is different, which is used by the component creator,
               * while onInit listeners are registered by consumers of the provider.
               */
              this.invokeOnInitCallbacks(instance, instanceIdentifier);
              /**
               * Order is important
               * onInstanceCreated() should be called after this.instances.set(instanceIdentifier, instance); which
               * makes `isInitialized()` return true.
               */
              if (this.component.onInstanceCreated) {
                  try {
                      this.component.onInstanceCreated(this.container, instanceIdentifier, instance);
                  }
                  catch (_a) {
                      // ignore errors in the onInstanceCreatedCallback
                  }
              }
          }
          return instance || null;
      }
      normalizeInstanceIdentifier(identifier = DEFAULT_ENTRY_NAME$1) {
          if (this.component) {
              return this.component.multipleInstances ? identifier : DEFAULT_ENTRY_NAME$1;
          }
          else {
              return identifier; // assume multiple instances are supported before the component is provided.
          }
      }
      shouldAutoInitialize() {
          return (!!this.component &&
              this.component.instantiationMode !== "EXPLICIT" /* InstantiationMode.EXPLICIT */);
      }
  }
  // undefined should be passed to the service factory for the default instance
  function normalizeIdentifierForFactory(identifier) {
      return identifier === DEFAULT_ENTRY_NAME$1 ? undefined : identifier;
  }
  function isComponentEager(component) {
      return component.instantiationMode === "EAGER" /* InstantiationMode.EAGER */;
  }

  /**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
  /**
   * ComponentContainer that provides Providers for service name T, e.g. `auth`, `auth-internal`
   */
  class ComponentContainer {
      constructor(name) {
          this.name = name;
          this.providers = new Map();
      }
      /**
       *
       * @param component Component being added
       * @param overwrite When a component with the same name has already been registered,
       * if overwrite is true: overwrite the existing component with the new component and create a new
       * provider with the new component. It can be useful in tests where you want to use different mocks
       * for different tests.
       * if overwrite is false: throw an exception
       */
      addComponent(component) {
          const provider = this.getProvider(component.name);
          if (provider.isComponentSet()) {
              throw new Error(`Component ${component.name} has already been registered with ${this.name}`);
          }
          provider.setComponent(component);
      }
      addOrOverwriteComponent(component) {
          const provider = this.getProvider(component.name);
          if (provider.isComponentSet()) {
              // delete the existing provider from the container, so we can register the new component
              this.providers.delete(component.name);
          }
          this.addComponent(component);
      }
      /**
       * getProvider provides a type safe interface where it can only be called with a field name
       * present in NameServiceMapping interface.
       *
       * Firebase SDKs providing services should extend NameServiceMapping interface to register
       * themselves.
       */
      getProvider(name) {
          if (this.providers.has(name)) {
              return this.providers.get(name);
          }
          // create a Provider for a service that hasn't registered with Firebase
          const provider = new Provider(name, this);
          this.providers.set(name, provider);
          return provider;
      }
      getProviders() {
          return Array.from(this.providers.values());
      }
  }
  /**
   * The JS SDK supports 5 log levels and also allows a user the ability to
   * silence the logs altogether.
   *
   * The order is a follows:
   * DEBUG < VERBOSE < INFO < WARN < ERROR
   *
   * All of the log types above the current log level will be captured (i.e. if
   * you set the log level to `INFO`, errors will still be logged, but `DEBUG` and
   * `VERBOSE` logs will not)
   */
  var LogLevel;
  (function (LogLevel) {
      LogLevel[LogLevel["DEBUG"] = 0] = "DEBUG";
      LogLevel[LogLevel["VERBOSE"] = 1] = "VERBOSE";
      LogLevel[LogLevel["INFO"] = 2] = "INFO";
      LogLevel[LogLevel["WARN"] = 3] = "WARN";
      LogLevel[LogLevel["ERROR"] = 4] = "ERROR";
      LogLevel[LogLevel["SILENT"] = 5] = "SILENT";
  })(LogLevel || (LogLevel = {}));
  const levelStringToEnum = {
      'debug': LogLevel.DEBUG,
      'verbose': LogLevel.VERBOSE,
      'info': LogLevel.INFO,
      'warn': LogLevel.WARN,
      'error': LogLevel.ERROR,
      'silent': LogLevel.SILENT
  };
  /**
   * The default log level
   */
  const defaultLogLevel = LogLevel.INFO;
  /**
   * By default, `console.debug` is not displayed in the developer console (in
   * chrome). To avoid forcing users to have to opt-in to these logs twice
   * (i.e. once for firebase, and once in the console), we are sending `DEBUG`
   * logs to the `console.log` function.
   */
  const ConsoleMethod = {
      [LogLevel.DEBUG]: 'log',
      [LogLevel.VERBOSE]: 'log',
      [LogLevel.INFO]: 'info',
      [LogLevel.WARN]: 'warn',
      [LogLevel.ERROR]: 'error'
  };
  /**
   * The default log handler will forward DEBUG, VERBOSE, INFO, WARN, and ERROR
   * messages on to their corresponding console counterparts (if the log method
   * is supported by the current log level)
   */
  const defaultLogHandler$1 = (instance, logType, ...args) => {
      if (logType < instance.logLevel) {
          return;
      }
      const now = new Date().toISOString();
      const method = ConsoleMethod[logType];
      if (method) {
          console[method](`[${now}]  ${instance.name}:`, ...args);
      }
      else {
          throw new Error(`Attempted to log a message with an invalid logType (value: ${logType})`);
      }
  };
  class Logger {
      /**
       * Gives you an instance of a Logger to capture messages according to
       * Firebase's logging scheme.
       *
       * @param name The name that the logs will be associated with
       */
      constructor(name) {
          this.name = name;
          /**
           * The log level of the given Logger instance.
           */
          this._logLevel = defaultLogLevel;
          /**
           * The main (internal) log handler for the Logger instance.
           * Can be set to a new function in internal package code but not by user.
           */
          this._logHandler = defaultLogHandler$1;
          /**
           * The optional, additional, user-defined log handler for the Logger instance.
           */
          this._userLogHandler = null;
      }
      get logLevel() {
          return this._logLevel;
      }
      set logLevel(val) {
          if (!(val in LogLevel)) {
              throw new TypeError(`Invalid value "${val}" assigned to \`logLevel\``);
          }
          this._logLevel = val;
      }
      // Workaround for setter/getter having to be the same type.
      setLogLevel(val) {
          this._logLevel = typeof val === 'string' ? levelStringToEnum[val] : val;
      }
      get logHandler() {
          return this._logHandler;
      }
      set logHandler(val) {
          if (typeof val !== 'function') {
              throw new TypeError('Value assigned to `logHandler` must be a function');
          }
          this._logHandler = val;
      }
      get userLogHandler() {
          return this._userLogHandler;
      }
      set userLogHandler(val) {
          this._userLogHandler = val;
      }
      /**
       * The functions below are all based on the `console` interface
       */
      debug(...args) {
          this._userLogHandler && this._userLogHandler(this, LogLevel.DEBUG, ...args);
          this._logHandler(this, LogLevel.DEBUG, ...args);
      }
      log(...args) {
          this._userLogHandler &&
              this._userLogHandler(this, LogLevel.VERBOSE, ...args);
          this._logHandler(this, LogLevel.VERBOSE, ...args);
      }
      info(...args) {
          this._userLogHandler && this._userLogHandler(this, LogLevel.INFO, ...args);
          this._logHandler(this, LogLevel.INFO, ...args);
      }
      warn(...args) {
          this._userLogHandler && this._userLogHandler(this, LogLevel.WARN, ...args);
          this._logHandler(this, LogLevel.WARN, ...args);
      }
      error(...args) {
          this._userLogHandler && this._userLogHandler(this, LogLevel.ERROR, ...args);
          this._logHandler(this, LogLevel.ERROR, ...args);
      }
  }

  const instanceOfAny = (object, constructors) => constructors.some((c) => object instanceof c);

  let idbProxyableTypes;
  let cursorAdvanceMethods;
  // This is a function to prevent it throwing up in node environments.
  function getIdbProxyableTypes() {
      return (idbProxyableTypes ||
          (idbProxyableTypes = [
              IDBDatabase,
              IDBObjectStore,
              IDBIndex,
              IDBCursor,
              IDBTransaction,
          ]));
  }
  // This is a function to prevent it throwing up in node environments.
  function getCursorAdvanceMethods() {
      return (cursorAdvanceMethods ||
          (cursorAdvanceMethods = [
              IDBCursor.prototype.advance,
              IDBCursor.prototype.continue,
              IDBCursor.prototype.continuePrimaryKey,
          ]));
  }
  const cursorRequestMap = new WeakMap();
  const transactionDoneMap = new WeakMap();
  const transactionStoreNamesMap = new WeakMap();
  const transformCache = new WeakMap();
  const reverseTransformCache = new WeakMap();
  function promisifyRequest(request) {
      const promise = new Promise((resolve, reject) => {
          const unlisten = () => {
              request.removeEventListener('success', success);
              request.removeEventListener('error', error);
          };
          const success = () => {
              resolve(wrap(request.result));
              unlisten();
          };
          const error = () => {
              reject(request.error);
              unlisten();
          };
          request.addEventListener('success', success);
          request.addEventListener('error', error);
      });
      promise
          .then((value) => {
          // Since cursoring reuses the IDBRequest (*sigh*), we cache it for later retrieval
          // (see wrapFunction).
          if (value instanceof IDBCursor) {
              cursorRequestMap.set(value, request);
          }
          // Catching to avoid "Uncaught Promise exceptions"
      })
          .catch(() => { });
      // This mapping exists in reverseTransformCache but doesn't doesn't exist in transformCache. This
      // is because we create many promises from a single IDBRequest.
      reverseTransformCache.set(promise, request);
      return promise;
  }
  function cacheDonePromiseForTransaction(tx) {
      // Early bail if we've already created a done promise for this transaction.
      if (transactionDoneMap.has(tx))
          return;
      const done = new Promise((resolve, reject) => {
          const unlisten = () => {
              tx.removeEventListener('complete', complete);
              tx.removeEventListener('error', error);
              tx.removeEventListener('abort', error);
          };
          const complete = () => {
              resolve();
              unlisten();
          };
          const error = () => {
              reject(tx.error || new DOMException('AbortError', 'AbortError'));
              unlisten();
          };
          tx.addEventListener('complete', complete);
          tx.addEventListener('error', error);
          tx.addEventListener('abort', error);
      });
      // Cache it for later retrieval.
      transactionDoneMap.set(tx, done);
  }
  let idbProxyTraps = {
      get(target, prop, receiver) {
          if (target instanceof IDBTransaction) {
              // Special handling for transaction.done.
              if (prop === 'done')
                  return transactionDoneMap.get(target);
              // Polyfill for objectStoreNames because of Edge.
              if (prop === 'objectStoreNames') {
                  return target.objectStoreNames || transactionStoreNamesMap.get(target);
              }
              // Make tx.store return the only store in the transaction, or undefined if there are many.
              if (prop === 'store') {
                  return receiver.objectStoreNames[1]
                      ? undefined
                      : receiver.objectStore(receiver.objectStoreNames[0]);
              }
          }
          // Else transform whatever we get back.
          return wrap(target[prop]);
      },
      set(target, prop, value) {
          target[prop] = value;
          return true;
      },
      has(target, prop) {
          if (target instanceof IDBTransaction &&
              (prop === 'done' || prop === 'store')) {
              return true;
          }
          return prop in target;
      },
  };
  function replaceTraps(callback) {
      idbProxyTraps = callback(idbProxyTraps);
  }
  function wrapFunction(func) {
      // Due to expected object equality (which is enforced by the caching in `wrap`), we
      // only create one new func per func.
      // Edge doesn't support objectStoreNames (booo), so we polyfill it here.
      if (func === IDBDatabase.prototype.transaction &&
          !('objectStoreNames' in IDBTransaction.prototype)) {
          return function (storeNames, ...args) {
              const tx = func.call(unwrap(this), storeNames, ...args);
              transactionStoreNamesMap.set(tx, storeNames.sort ? storeNames.sort() : [storeNames]);
              return wrap(tx);
          };
      }
      // Cursor methods are special, as the behaviour is a little more different to standard IDB. In
      // IDB, you advance the cursor and wait for a new 'success' on the IDBRequest that gave you the
      // cursor. It's kinda like a promise that can resolve with many values. That doesn't make sense
      // with real promises, so each advance methods returns a new promise for the cursor object, or
      // undefined if the end of the cursor has been reached.
      if (getCursorAdvanceMethods().includes(func)) {
          return function (...args) {
              // Calling the original function with the proxy as 'this' causes ILLEGAL INVOCATION, so we use
              // the original object.
              func.apply(unwrap(this), args);
              return wrap(cursorRequestMap.get(this));
          };
      }
      return function (...args) {
          // Calling the original function with the proxy as 'this' causes ILLEGAL INVOCATION, so we use
          // the original object.
          return wrap(func.apply(unwrap(this), args));
      };
  }
  function transformCachableValue(value) {
      if (typeof value === 'function')
          return wrapFunction(value);
      // This doesn't return, it just creates a 'done' promise for the transaction,
      // which is later returned for transaction.done (see idbObjectHandler).
      if (value instanceof IDBTransaction)
          cacheDonePromiseForTransaction(value);
      if (instanceOfAny(value, getIdbProxyableTypes()))
          return new Proxy(value, idbProxyTraps);
      // Return the same value back if we're not going to transform it.
      return value;
  }
  function wrap(value) {
      // We sometimes generate multiple promises from a single IDBRequest (eg when cursoring), because
      // IDB is weird and a single IDBRequest can yield many responses, so these can't be cached.
      if (value instanceof IDBRequest)
          return promisifyRequest(value);
      // If we've already transformed this value before, reuse the transformed value.
      // This is faster, but it also provides object equality.
      if (transformCache.has(value))
          return transformCache.get(value);
      const newValue = transformCachableValue(value);
      // Not all types are transformed.
      // These may be primitive types, so they can't be WeakMap keys.
      if (newValue !== value) {
          transformCache.set(value, newValue);
          reverseTransformCache.set(newValue, value);
      }
      return newValue;
  }
  const unwrap = (value) => reverseTransformCache.get(value);

  /**
   * Open a database.
   *
   * @param name Name of the database.
   * @param version Schema version.
   * @param callbacks Additional callbacks.
   */
  function openDB(name, version, { blocked, upgrade, blocking, terminated } = {}) {
      const request = indexedDB.open(name, version);
      const openPromise = wrap(request);
      if (upgrade) {
          request.addEventListener('upgradeneeded', (event) => {
              upgrade(wrap(request.result), event.oldVersion, event.newVersion, wrap(request.transaction), event);
          });
      }
      if (blocked) {
          request.addEventListener('blocked', (event) => blocked(
          // Casting due to https://github.com/microsoft/TypeScript-DOM-lib-generator/pull/1405
          event.oldVersion, event.newVersion, event));
      }
      openPromise
          .then((db) => {
          if (terminated)
              db.addEventListener('close', () => terminated());
          if (blocking) {
              db.addEventListener('versionchange', (event) => blocking(event.oldVersion, event.newVersion, event));
          }
      })
          .catch(() => { });
      return openPromise;
  }

  const readMethods = ['get', 'getKey', 'getAll', 'getAllKeys', 'count'];
  const writeMethods = ['put', 'add', 'delete', 'clear'];
  const cachedMethods = new Map();
  function getMethod(target, prop) {
      if (!(target instanceof IDBDatabase &&
          !(prop in target) &&
          typeof prop === 'string')) {
          return;
      }
      if (cachedMethods.get(prop))
          return cachedMethods.get(prop);
      const targetFuncName = prop.replace(/FromIndex$/, '');
      const useIndex = prop !== targetFuncName;
      const isWrite = writeMethods.includes(targetFuncName);
      if (
      // Bail if the target doesn't exist on the target. Eg, getAll isn't in Edge.
      !(targetFuncName in (useIndex ? IDBIndex : IDBObjectStore).prototype) ||
          !(isWrite || readMethods.includes(targetFuncName))) {
          return;
      }
      const method = async function (storeName, ...args) {
          // isWrite ? 'readwrite' : undefined gzipps better, but fails in Edge :(
          const tx = this.transaction(storeName, isWrite ? 'readwrite' : 'readonly');
          let target = tx.store;
          if (useIndex)
              target = target.index(args.shift());
          // Must reject if op rejects.
          // If it's a write operation, must reject if tx.done rejects.
          // Must reject with op rejection first.
          // Must resolve with op value.
          // Must handle both promises (no unhandled rejections)
          return (await Promise.all([
              target[targetFuncName](...args),
              isWrite && tx.done,
          ]))[0];
      };
      cachedMethods.set(prop, method);
      return method;
  }
  replaceTraps((oldTraps) => ({
      ...oldTraps,
      get: (target, prop, receiver) => getMethod(target, prop) || oldTraps.get(target, prop, receiver),
      has: (target, prop) => !!getMethod(target, prop) || oldTraps.has(target, prop),
  }));

  /**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
  class PlatformLoggerServiceImpl {
      constructor(container) {
          this.container = container;
      }
      // In initial implementation, this will be called by installations on
      // auth token refresh, and installations will send this string.
      getPlatformInfoString() {
          const providers = this.container.getProviders();
          // Loop through providers and get library/version pairs from any that are
          // version components.
          return providers
              .map(provider => {
              if (isVersionServiceProvider(provider)) {
                  const service = provider.getImmediate();
                  return `${service.library}/${service.version}`;
              }
              else {
                  return null;
              }
          })
              .filter(logString => logString)
              .join(' ');
      }
  }
  /**
   *
   * @param provider check if this provider provides a VersionService
   *
   * NOTE: Using Provider<'app-version'> is a hack to indicate that the provider
   * provides VersionService. The provider is not necessarily a 'app-version'
   * provider.
   */
  function isVersionServiceProvider(provider) {
      const component = provider.getComponent();
      return (component === null || component === void 0 ? void 0 : component.type) === "VERSION" /* ComponentType.VERSION */;
  }

  const name$o = "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
  const version$1 = "0.9.25";

  /**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
  const logger = new Logger('https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js');

  const name$n = "@firebase/app-compat";

  const name$m = "@firebase/analytics-compat";

  const name$l = "@firebase/analytics";

  const name$k = "@firebase/app-check-compat";

  const name$j = "@firebase/app-check";

  const name$i = "@firebase/auth";

  const name$h = "@firebase/auth-compat";

  const name$g = "@firebase/database";

  const name$f = "@firebase/database-compat";

  const name$e = "@firebase/functions";

  const name$d = "@firebase/functions-compat";

  const name$c = "@firebase/installations";

  const name$b = "@firebase/installations-compat";

  const name$a = "@firebase/messaging";

  const name$9 = "@firebase/messaging-compat";

  const name$8 = "@firebase/performance";

  const name$7 = "@firebase/performance-compat";

  const name$6 = "@firebase/remote-config";

  const name$5 = "@firebase/remote-config-compat";

  const name$4 = "@firebase/storage";

  const name$3 = "@firebase/storage-compat";

  const name$2 = "@firebase/firestore";

  const name$1 = "@firebase/firestore-compat";

  const name$p = "firebase";
  const version$2 = "10.7.1";

  /**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
  /**
   * The default app name
   *
   * @internal
   */
  const DEFAULT_ENTRY_NAME = '[DEFAULT]';
  const PLATFORM_LOG_STRING = {
      [name$o]: 'fire-core',
      [name$n]: 'fire-core-compat',
      [name$l]: 'fire-analytics',
      [name$m]: 'fire-analytics-compat',
      [name$j]: 'fire-app-check',
      [name$k]: 'fire-app-check-compat',
      [name$i]: 'fire-auth',
      [name$h]: 'fire-auth-compat',
      [name$g]: 'fire-rtdb',
      [name$f]: 'fire-rtdb-compat',
      [name$e]: 'fire-fn',
      [name$d]: 'fire-fn-compat',
      [name$c]: 'fire-iid',
      [name$b]: 'fire-iid-compat',
      [name$a]: 'fire-fcm',
      [name$9]: 'fire-fcm-compat',
      [name$8]: 'fire-perf',
      [name$7]: 'fire-perf-compat',
      [name$6]: 'fire-rc',
      [name$5]: 'fire-rc-compat',
      [name$4]: 'fire-gcs',
      [name$3]: 'fire-gcs-compat',
      [name$2]: 'fire-fst',
      [name$1]: 'fire-fst-compat',
      'fire-js': 'fire-js',
      [name$p]: 'fire-js-all'
  };

  /**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
  /**
   * @internal
   */
  const _apps = new Map();
  /**
   * Registered components.
   *
   * @internal
   */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const _components = new Map();
  /**
   * @param component - the component being added to this app's container
   *
   * @internal
   */
  function _addComponent(app, component) {
      try {
          app.container.addComponent(component);
      }
      catch (e) {
          logger.debug(`Component ${component.name} failed to register with FirebaseApp ${app.name}`, e);
      }
  }
  /**
   *
   * @param component - the component to register
   * @returns whether or not the component is registered successfully
   *
   * @internal
   */
  function _registerComponent(component) {
      const componentName = component.name;
      if (_components.has(componentName)) {
          logger.debug(`There were multiple attempts to register component ${componentName}.`);
          return false;
      }
      _components.set(componentName, component);
      // add the component to existing app instances
      for (const app of _apps.values()) {
          _addComponent(app, component);
      }
      return true;
  }
  /**
   *
   * @param app - FirebaseApp instance
   * @param name - service name
   *
   * @returns the provider for the service with the matching name
   *
   * @internal
   */
  function _getProvider(app, name) {
      const heartbeatController = app.container
          .getProvider('heartbeat')
          .getImmediate({ optional: true });
      if (heartbeatController) {
          void heartbeatController.triggerHeartbeat();
      }
      return app.container.getProvider(name);
  }

  /**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
  const ERRORS = {
      ["no-app" /* AppError.NO_APP */]: "No Firebase App '{$appName}' has been created - " +
          'call initializeApp() first',
      ["bad-app-name" /* AppError.BAD_APP_NAME */]: "Illegal App name: '{$appName}",
      ["duplicate-app" /* AppError.DUPLICATE_APP */]: "Firebase App named '{$appName}' already exists with different options or config",
      ["app-deleted" /* AppError.APP_DELETED */]: "Firebase App named '{$appName}' already deleted",
      ["no-options" /* AppError.NO_OPTIONS */]: 'Need to provide options, when not being deployed to hosting via source.',
      ["invalid-app-argument" /* AppError.INVALID_APP_ARGUMENT */]: 'firebase.{$appName}() takes either no argument or a ' +
          'Firebase App instance.',
      ["invalid-log-argument" /* AppError.INVALID_LOG_ARGUMENT */]: 'First argument to `onLog` must be null or a function.',
      ["idb-open" /* AppError.IDB_OPEN */]: 'Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.',
      ["idb-get" /* AppError.IDB_GET */]: 'Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.',
      ["idb-set" /* AppError.IDB_WRITE */]: 'Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.',
      ["idb-delete" /* AppError.IDB_DELETE */]: 'Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.'
  };
  const ERROR_FACTORY = new ErrorFactory('app', 'Firebase', ERRORS);

  /**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
  class FirebaseAppImpl {
      constructor(options, config, container) {
          this._isDeleted = false;
          this._options = Object.assign({}, options);
          this._config = Object.assign({}, config);
          this._name = config.name;
          this._automaticDataCollectionEnabled =
              config.automaticDataCollectionEnabled;
          this._container = container;
          this.container.addComponent(new Component$1('app', () => this, "PUBLIC" /* ComponentType.PUBLIC */));
      }
      get automaticDataCollectionEnabled() {
          this.checkDestroyed();
          return this._automaticDataCollectionEnabled;
      }
      set automaticDataCollectionEnabled(val) {
          this.checkDestroyed();
          this._automaticDataCollectionEnabled = val;
      }
      get name() {
          this.checkDestroyed();
          return this._name;
      }
      get options() {
          this.checkDestroyed();
          return this._options;
      }
      get config() {
          this.checkDestroyed();
          return this._config;
      }
      get container() {
          return this._container;
      }
      get isDeleted() {
          return this._isDeleted;
      }
      set isDeleted(val) {
          this._isDeleted = val;
      }
      /**
       * This function will throw an Error if the App has already been deleted -
       * use before performing API actions on the App.
       */
      checkDestroyed() {
          if (this.isDeleted) {
              throw ERROR_FACTORY.create("app-deleted" /* AppError.APP_DELETED */, { appName: this._name });
          }
      }
  }

  /**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
  /**
   * The current SDK version.
   *
   * @public
   */
  const SDK_VERSION = version$2;
  function initializeApp(_options, rawConfig = {}) {
      let options = _options;
      if (typeof rawConfig !== 'object') {
          const name = rawConfig;
          rawConfig = { name };
      }
      const config = Object.assign({ name: DEFAULT_ENTRY_NAME, automaticDataCollectionEnabled: false }, rawConfig);
      const name = config.name;
      if (typeof name !== 'string' || !name) {
          throw ERROR_FACTORY.create("bad-app-name" /* AppError.BAD_APP_NAME */, {
              appName: String(name)
          });
      }
      options || (options = getDefaultAppConfig());
      if (!options) {
          throw ERROR_FACTORY.create("no-options" /* AppError.NO_OPTIONS */);
      }
      const existingApp = _apps.get(name);
      if (existingApp) {
          // return the existing app if options and config deep equal the ones in the existing app.
          if (deepEqual(options, existingApp.options) &&
              deepEqual(config, existingApp.config)) {
              return existingApp;
          }
          else {
              throw ERROR_FACTORY.create("duplicate-app" /* AppError.DUPLICATE_APP */, { appName: name });
          }
      }
      const container = new ComponentContainer(name);
      for (const component of _components.values()) {
          container.addComponent(component);
      }
      const newApp = new FirebaseAppImpl(options, config, container);
      _apps.set(name, newApp);
      return newApp;
  }
  /**
   * Retrieves a {@link @firebase/app#FirebaseApp} instance.
   *
   * When called with no arguments, the default app is returned. When an app name
   * is provided, the app corresponding to that name is returned.
   *
   * An exception is thrown if the app being retrieved has not yet been
   * initialized.
   *
   * @example
   * ```javascript
   * // Return the default app
   * const app = getApp();
   * ```
   *
   * @example
   * ```javascript
   * // Return a named app
   * const otherApp = getApp("otherApp");
   * ```
   *
   * @param name - Optional name of the app to return. If no name is
   *   provided, the default is `"[DEFAULT]"`.
   *
   * @returns The app corresponding to the provided app name.
   *   If no app name is provided, the default app is returned.
   *
   * @public
   */
  function getApp(name = DEFAULT_ENTRY_NAME) {
      const app = _apps.get(name);
      if (!app && name === DEFAULT_ENTRY_NAME && getDefaultAppConfig()) {
          return initializeApp();
      }
      if (!app) {
          throw ERROR_FACTORY.create("no-app" /* AppError.NO_APP */, { appName: name });
      }
      return app;
  }
  /**
   * Registers a library's name and version for platform logging purposes.
   * @param library - Name of 1p or 3p library (e.g. firestore, angularfire)
   * @param version - Current version of that library.
   * @param variant - Bundle variant, e.g., node, rn, etc.
   *
   * @public
   */
  function registerVersion(libraryKeyOrName, version, variant) {
      var _a;
      // TODO: We can use this check to whitelist strings when/if we set up
      // a good whitelist system.
      let library = (_a = PLATFORM_LOG_STRING[libraryKeyOrName]) !== null && _a !== void 0 ? _a : libraryKeyOrName;
      if (variant) {
          library += `-${variant}`;
      }
      const libraryMismatch = library.match(/\s|\//);
      const versionMismatch = version.match(/\s|\//);
      if (libraryMismatch || versionMismatch) {
          const warning = [
              `Unable to register library "${library}" with version "${version}":`
          ];
          if (libraryMismatch) {
              warning.push(`library name "${library}" contains illegal characters (whitespace or "/")`);
          }
          if (libraryMismatch && versionMismatch) {
              warning.push('and');
          }
          if (versionMismatch) {
              warning.push(`version name "${version}" contains illegal characters (whitespace or "/")`);
          }
          logger.warn(warning.join(' '));
          return;
      }
      _registerComponent(new Component$1(`${library}-version`, () => ({ library, version }), "VERSION" /* ComponentType.VERSION */));
  }

  /**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
  const DB_NAME = 'firebase-heartbeat-database';
  const DB_VERSION = 1;
  const STORE_NAME = 'firebase-heartbeat-store';
  let dbPromise = null;
  function getDbPromise() {
      if (!dbPromise) {
          dbPromise = openDB(DB_NAME, DB_VERSION, {
              upgrade: (db, oldVersion) => {
                  // We don't use 'break' in this switch statement, the fall-through
                  // behavior is what we want, because if there are multiple versions between
                  // the old version and the current version, we want ALL the migrations
                  // that correspond to those versions to run, not only the last one.
                  // eslint-disable-next-line default-case
                  switch (oldVersion) {
                      case 0:
                          db.createObjectStore(STORE_NAME);
                  }
              }
          }).catch(e => {
              throw ERROR_FACTORY.create("idb-open" /* AppError.IDB_OPEN */, {
                  originalErrorMessage: e.message
              });
          });
      }
      return dbPromise;
  }
  async function readHeartbeatsFromIndexedDB(app) {
      try {
          const db = await getDbPromise();
          const result = await db
              .transaction(STORE_NAME)
              .objectStore(STORE_NAME)
              .get(computeKey(app));
          return result;
      }
      catch (e) {
          if (e instanceof FirebaseError) {
              logger.warn(e.message);
          }
          else {
              const idbGetError = ERROR_FACTORY.create("idb-get" /* AppError.IDB_GET */, {
                  originalErrorMessage: e === null || e === void 0 ? void 0 : e.message
              });
              logger.warn(idbGetError.message);
          }
      }
  }
  async function writeHeartbeatsToIndexedDB(app, heartbeatObject) {
      try {
          const db = await getDbPromise();
          const tx = db.transaction(STORE_NAME, 'readwrite');
          const objectStore = tx.objectStore(STORE_NAME);
          await objectStore.put(heartbeatObject, computeKey(app));
          await tx.done;
      }
      catch (e) {
          if (e instanceof FirebaseError) {
              logger.warn(e.message);
          }
          else {
              const idbGetError = ERROR_FACTORY.create("idb-set" /* AppError.IDB_WRITE */, {
                  originalErrorMessage: e === null || e === void 0 ? void 0 : e.message
              });
              logger.warn(idbGetError.message);
          }
      }
  }
  function computeKey(app) {
      return `${app.name}!${app.options.appId}`;
  }

  /**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
  const MAX_HEADER_BYTES = 1024;
  // 30 days
  const STORED_HEARTBEAT_RETENTION_MAX_MILLIS = 30 * 24 * 60 * 60 * 1000;
  class HeartbeatServiceImpl {
      constructor(container) {
          this.container = container;
          /**
           * In-memory cache for heartbeats, used by getHeartbeatsHeader() to generate
           * the header string.
           * Stores one record per date. This will be consolidated into the standard
           * format of one record per user agent string before being sent as a header.
           * Populated from indexedDB when the controller is instantiated and should
           * be kept in sync with indexedDB.
           * Leave public for easier testing.
           */
          this._heartbeatsCache = null;
          const app = this.container.getProvider('app').getImmediate();
          this._storage = new HeartbeatStorageImpl(app);
          this._heartbeatsCachePromise = this._storage.read().then(result => {
              this._heartbeatsCache = result;
              return result;
          });
      }
      /**
       * Called to report a heartbeat. The function will generate
       * a HeartbeatsByUserAgent object, update heartbeatsCache, and persist it
       * to IndexedDB.
       * Note that we only store one heartbeat per day. So if a heartbeat for today is
       * already logged, subsequent calls to this function in the same day will be ignored.
       */
      async triggerHeartbeat() {
          var _a, _b;
          const platformLogger = this.container
              .getProvider('platform-logger')
              .getImmediate();
          // This is the "Firebase user agent" string from the platform logger
          // service, not the browser user agent.
          const agent = platformLogger.getPlatformInfoString();
          const date = getUTCDateString();
          if (((_a = this._heartbeatsCache) === null || _a === void 0 ? void 0 : _a.heartbeats) == null) {
              this._heartbeatsCache = await this._heartbeatsCachePromise;
              // If we failed to construct a heartbeats cache, then return immediately.
              if (((_b = this._heartbeatsCache) === null || _b === void 0 ? void 0 : _b.heartbeats) == null) {
                  return;
              }
          }
          // Do not store a heartbeat if one is already stored for this day
          // or if a header has already been sent today.
          if (this._heartbeatsCache.lastSentHeartbeatDate === date ||
              this._heartbeatsCache.heartbeats.some(singleDateHeartbeat => singleDateHeartbeat.date === date)) {
              return;
          }
          else {
              // There is no entry for this date. Create one.
              this._heartbeatsCache.heartbeats.push({ date, agent });
          }
          // Remove entries older than 30 days.
          this._heartbeatsCache.heartbeats = this._heartbeatsCache.heartbeats.filter(singleDateHeartbeat => {
              const hbTimestamp = new Date(singleDateHeartbeat.date).valueOf();
              const now = Date.now();
              return now - hbTimestamp <= STORED_HEARTBEAT_RETENTION_MAX_MILLIS;
          });
          return this._storage.overwrite(this._heartbeatsCache);
      }
      /**
       * Returns a base64 encoded string which can be attached to the heartbeat-specific header directly.
       * It also clears all heartbeats from memory as well as in IndexedDB.
       *
       * NOTE: Consuming product SDKs should not send the header if this method
       * returns an empty string.
       */
      async getHeartbeatsHeader() {
          var _a;
          if (this._heartbeatsCache === null) {
              await this._heartbeatsCachePromise;
          }
          // If it's still null or the array is empty, there is no data to send.
          if (((_a = this._heartbeatsCache) === null || _a === void 0 ? void 0 : _a.heartbeats) == null ||
              this._heartbeatsCache.heartbeats.length === 0) {
              return '';
          }
          const date = getUTCDateString();
          // Extract as many heartbeats from the cache as will fit under the size limit.
          const { heartbeatsToSend, unsentEntries } = extractHeartbeatsForHeader(this._heartbeatsCache.heartbeats);
          const headerString = base64urlEncodeWithoutPadding$1(JSON.stringify({ version: 2, heartbeats: heartbeatsToSend }));
          // Store last sent date to prevent another being logged/sent for the same day.
          this._heartbeatsCache.lastSentHeartbeatDate = date;
          if (unsentEntries.length > 0) {
              // Store any unsent entries if they exist.
              this._heartbeatsCache.heartbeats = unsentEntries;
              // This seems more likely than emptying the array (below) to lead to some odd state
              // since the cache isn't empty and this will be called again on the next request,
              // and is probably safest if we await it.
              await this._storage.overwrite(this._heartbeatsCache);
          }
          else {
              this._heartbeatsCache.heartbeats = [];
              // Do not wait for this, to reduce latency.
              void this._storage.overwrite(this._heartbeatsCache);
          }
          return headerString;
      }
  }
  function getUTCDateString() {
      const today = new Date();
      // Returns date format 'YYYY-MM-DD'
      return today.toISOString().substring(0, 10);
  }
  function extractHeartbeatsForHeader(heartbeatsCache, maxSize = MAX_HEADER_BYTES) {
      // Heartbeats grouped by user agent in the standard format to be sent in
      // the header.
      const heartbeatsToSend = [];
      // Single date format heartbeats that are not sent.
      let unsentEntries = heartbeatsCache.slice();
      for (const singleDateHeartbeat of heartbeatsCache) {
          // Look for an existing entry with the same user agent.
          const heartbeatEntry = heartbeatsToSend.find(hb => hb.agent === singleDateHeartbeat.agent);
          if (!heartbeatEntry) {
              // If no entry for this user agent exists, create one.
              heartbeatsToSend.push({
                  agent: singleDateHeartbeat.agent,
                  dates: [singleDateHeartbeat.date]
              });
              if (countBytes(heartbeatsToSend) > maxSize) {
                  // If the header would exceed max size, remove the added heartbeat
                  // entry and stop adding to the header.
                  heartbeatsToSend.pop();
                  break;
              }
          }
          else {
              heartbeatEntry.dates.push(singleDateHeartbeat.date);
              // If the header would exceed max size, remove the added date
              // and stop adding to the header.
              if (countBytes(heartbeatsToSend) > maxSize) {
                  heartbeatEntry.dates.pop();
                  break;
              }
          }
          // Pop unsent entry from queue. (Skipped if adding the entry exceeded
          // quota and the loop breaks early.)
          unsentEntries = unsentEntries.slice(1);
      }
      return {
          heartbeatsToSend,
          unsentEntries
      };
  }
  class HeartbeatStorageImpl {
      constructor(app) {
          this.app = app;
          this._canUseIndexedDBPromise = this.runIndexedDBEnvironmentCheck();
      }
      async runIndexedDBEnvironmentCheck() {
          if (!isIndexedDBAvailable()) {
              return false;
          }
          else {
              return validateIndexedDBOpenable()
                  .then(() => true)
                  .catch(() => false);
          }
      }
      /**
       * Read all heartbeats.
       */
      async read() {
          const canUseIndexedDB = await this._canUseIndexedDBPromise;
          if (!canUseIndexedDB) {
              return { heartbeats: [] };
          }
          else {
              const idbHeartbeatObject = await readHeartbeatsFromIndexedDB(this.app);
              if (idbHeartbeatObject === null || idbHeartbeatObject === void 0 ? void 0 : idbHeartbeatObject.heartbeats) {
                  return idbHeartbeatObject;
              }
              else {
                  return { heartbeats: [] };
              }
          }
      }
      // overwrite the storage with the provided heartbeats
      async overwrite(heartbeatsObject) {
          var _a;
          const canUseIndexedDB = await this._canUseIndexedDBPromise;
          if (!canUseIndexedDB) {
              return;
          }
          else {
              const existingHeartbeatsObject = await this.read();
              return writeHeartbeatsToIndexedDB(this.app, {
                  lastSentHeartbeatDate: (_a = heartbeatsObject.lastSentHeartbeatDate) !== null && _a !== void 0 ? _a : existingHeartbeatsObject.lastSentHeartbeatDate,
                  heartbeats: heartbeatsObject.heartbeats
              });
          }
      }
      // add heartbeats
      async add(heartbeatsObject) {
          var _a;
          const canUseIndexedDB = await this._canUseIndexedDBPromise;
          if (!canUseIndexedDB) {
              return;
          }
          else {
              const existingHeartbeatsObject = await this.read();
              return writeHeartbeatsToIndexedDB(this.app, {
                  lastSentHeartbeatDate: (_a = heartbeatsObject.lastSentHeartbeatDate) !== null && _a !== void 0 ? _a : existingHeartbeatsObject.lastSentHeartbeatDate,
                  heartbeats: [
                      ...existingHeartbeatsObject.heartbeats,
                      ...heartbeatsObject.heartbeats
                  ]
              });
          }
      }
  }
  /**
   * Calculate bytes of a HeartbeatsByUserAgent array after being wrapped
   * in a platform logging header JSON object, stringified, and converted
   * to base 64.
   */
  function countBytes(heartbeatsCache) {
      // base64 has a restricted set of characters, all of which should be 1 byte.
      return base64urlEncodeWithoutPadding$1(
      // heartbeatsCache wrapper properties
      JSON.stringify({ version: 2, heartbeats: heartbeatsCache })).length;
  }

  /**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
  function registerCoreComponents(variant) {
      _registerComponent(new Component$1('platform-logger', container => new PlatformLoggerServiceImpl(container), "PRIVATE" /* ComponentType.PRIVATE */));
      _registerComponent(new Component$1('heartbeat', container => new HeartbeatServiceImpl(container), "PRIVATE" /* ComponentType.PRIVATE */));
      // Register `app` package.
      registerVersion(name$o, version$1, variant);
      // BUILD_TARGET will be replaced by values like esm5, esm2017, cjs5, etc during the compilation
      registerVersion(name$o, version$1, 'esm2017');
      // Register platform SDK identifier (no version).
      registerVersion('fire-js', '');
  }

  /**
   * Firebase App
   *
   * @remarks This package coordinates the communication between the different Firebase components
   * @packageDocumentation
   */
  registerCoreComponents('');

  var name$q = "firebase";
  var version$3 = "10.7.1";

  /**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
  registerVersion(name$q, version$3, 'cdn');

  const i=!1,o="${JSCORE_VERSION}",assert=function(e,t){if(!e)throw assertionError(t)},assertionError=function(e){return new Error("Firebase Database ("+o+") INTERNAL ASSERT FAILED: "+e)},stringToByteArray$1=function(e){const t=[];let n=0;for(let r=0;r<e.length;r++){let i=e.charCodeAt(r);i<128?t[n++]=i:i<2048?(t[n++]=i>>6|192,t[n++]=63&i|128):55296==(64512&i)&&r+1<e.length&&56320==(64512&e.charCodeAt(r+1))?(i=65536+((1023&i)<<10)+(1023&e.charCodeAt(++r)),t[n++]=i>>18|240,t[n++]=i>>12&63|128,t[n++]=i>>6&63|128,t[n++]=63&i|128):(t[n++]=i>>12|224,t[n++]=i>>6&63|128,t[n++]=63&i|128);}return t},s={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:"function"==typeof atob,encodeByteArray(e,t){if(!Array.isArray(e))throw Error("encodeByteArray takes an array as a parameter");this.init_();const n=t?this.byteToCharMapWebSafe_:this.byteToCharMap_,r=[];for(let t=0;t<e.length;t+=3){const i=e[t],o=t+1<e.length,s=o?e[t+1]:0,a=t+2<e.length,l=a?e[t+2]:0,h=i>>2,c=(3&i)<<4|s>>4;let d=(15&s)<<2|l>>6,u=63&l;a||(u=64,o||(d=64)),r.push(n[h],n[c],n[d],n[u]);}return r.join("")},encodeString(e,t){return this.HAS_NATIVE_SUPPORT&&!t?btoa(e):this.encodeByteArray(stringToByteArray$1(e),t)},decodeString(e,t){return this.HAS_NATIVE_SUPPORT&&!t?atob(e):function(e){const t=[];let n=0,r=0;for(;n<e.length;){const i=e[n++];if(i<128)t[r++]=String.fromCharCode(i);else if(i>191&&i<224){const o=e[n++];t[r++]=String.fromCharCode((31&i)<<6|63&o);}else if(i>239&&i<365){const o=((7&i)<<18|(63&e[n++])<<12|(63&e[n++])<<6|63&e[n++])-65536;t[r++]=String.fromCharCode(55296+(o>>10)),t[r++]=String.fromCharCode(56320+(1023&o));}else {const o=e[n++],s=e[n++];t[r++]=String.fromCharCode((15&i)<<12|(63&o)<<6|63&s);}}return t.join("")}(this.decodeStringToByteArray(e,t))},decodeStringToByteArray(e,t){this.init_();const n=t?this.charToByteMapWebSafe_:this.charToByteMap_,r=[];for(let t=0;t<e.length;){const i=n[e.charAt(t++)],o=t<e.length?n[e.charAt(t)]:0;++t;const s=t<e.length?n[e.charAt(t)]:64;++t;const a=t<e.length?n[e.charAt(t)]:64;if(++t,null==i||null==o||null==s||null==a)throw new DecodeBase64StringError;const l=i<<2|o>>4;if(r.push(l),64!==s){const e=o<<4&240|s>>2;if(r.push(e),64!==a){const e=s<<6&192|a;r.push(e);}}}return r},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let e=0;e<this.ENCODED_VALS.length;e++)this.byteToCharMap_[e]=this.ENCODED_VALS.charAt(e),this.charToByteMap_[this.byteToCharMap_[e]]=e,this.byteToCharMapWebSafe_[e]=this.ENCODED_VALS_WEBSAFE.charAt(e),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[e]]=e,e>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(e)]=e,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(e)]=e);}}};class DecodeBase64StringError extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError";}}const base64Encode=function(e){const t=stringToByteArray$1(e);return s.encodeByteArray(t,!0)},base64urlEncodeWithoutPadding=function(e){return base64Encode(e).replace(/\./g,"")},base64Decode=function(e){try{return s.decodeString(e,!0)}catch(e){console.error("base64Decode failed: ",e);}return null};function deepCopy(e){return deepExtend(void 0,e)}function deepExtend(e,t){if(!(t instanceof Object))return t;switch(t.constructor){case Date:return new Date(t.getTime());case Object:void 0===e&&(e={});break;case Array:e=[];break;default:return t}for(const n in t)t.hasOwnProperty(n)&&"__proto__"!==n&&(e[n]=deepExtend(e[n],t[n]));return e}const getDefaultsFromGlobal=()=>function getGlobal(){if("undefined"!=typeof self)return self;if("undefined"!=typeof window)return window;if("undefined"!=typeof global)return global;throw new Error("Unable to locate global object.")}().__FIREBASE_DEFAULTS__,getDefaults=()=>{try{return getDefaultsFromGlobal()||(()=>{if("undefined"==typeof process||void 0===process.env)return;const e=process.env.__FIREBASE_DEFAULTS__;return e?JSON.parse(e):void 0})()||(()=>{if("undefined"==typeof document)return;let e;try{e=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/);}catch(e){return}const t=e&&base64Decode(e[1]);return t&&JSON.parse(t)})()}catch(e){return void console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${e}`)}},getDefaultEmulatorHostnameAndPort=e=>{const t=(e=>{var t,n;return null===(n=null===(t=getDefaults())||void 0===t?void 0:t.emulatorHosts)||void 0===n?void 0:n[e]})(e);if(!t)return;const n=t.lastIndexOf(":");if(n<=0||n+1===t.length)throw new Error(`Invalid host ${t} with no separate hostname and port!`);const r=parseInt(t.substring(n+1),10);return "["===t[0]?[t.substring(1,n-1),r]:[t.substring(0,n),r]};class Deferred{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise(((e,t)=>{this.resolve=e,this.reject=t;}));}wrapCallback(e){return (t,n)=>{t?this.reject(t):this.resolve(n),"function"==typeof e&&(this.promise.catch((()=>{})),1===e.length?e(t):e(t,n));}}}function isMobileCordova(){return "undefined"!=typeof window&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(function getUA(){return "undefined"!=typeof navigator&&"string"==typeof navigator.userAgent?navigator.userAgent:""}())}function isNodeSdk(){return !0===i}function jsonEval(e){return JSON.parse(e)}function stringify(e){return JSON.stringify(e)}const decode=function(e){let t={},n={},r={},i="";try{const o=e.split(".");t=jsonEval(base64Decode(o[0])||""),n=jsonEval(base64Decode(o[1])||""),i=o[2],r=n.d||{},delete n.d;}catch(e){}return {header:t,claims:n,data:r,signature:i}};function contains(e,t){return Object.prototype.hasOwnProperty.call(e,t)}function safeGet(e,t){return Object.prototype.hasOwnProperty.call(e,t)?e[t]:void 0}function isEmpty(e){for(const t in e)if(Object.prototype.hasOwnProperty.call(e,t))return !1;return !0}function map(e,t,n){const r={};for(const i in e)Object.prototype.hasOwnProperty.call(e,i)&&(r[i]=t.call(n,e[i],i,e));return r}class Sha1{constructor(){this.chain_=[],this.buf_=[],this.W_=[],this.pad_=[],this.inbuf_=0,this.total_=0,this.blockSize=64,this.pad_[0]=128;for(let e=1;e<this.blockSize;++e)this.pad_[e]=0;this.reset();}reset(){this.chain_[0]=1732584193,this.chain_[1]=4023233417,this.chain_[2]=2562383102,this.chain_[3]=271733878,this.chain_[4]=3285377520,this.inbuf_=0,this.total_=0;}compress_(e,t){t||(t=0);const n=this.W_;if("string"==typeof e)for(let r=0;r<16;r++)n[r]=e.charCodeAt(t)<<24|e.charCodeAt(t+1)<<16|e.charCodeAt(t+2)<<8|e.charCodeAt(t+3),t+=4;else for(let r=0;r<16;r++)n[r]=e[t]<<24|e[t+1]<<16|e[t+2]<<8|e[t+3],t+=4;for(let e=16;e<80;e++){const t=n[e-3]^n[e-8]^n[e-14]^n[e-16];n[e]=4294967295&(t<<1|t>>>31);}let r,i,o=this.chain_[0],s=this.chain_[1],a=this.chain_[2],l=this.chain_[3],h=this.chain_[4];for(let e=0;e<80;e++){e<40?e<20?(r=l^s&(a^l),i=1518500249):(r=s^a^l,i=1859775393):e<60?(r=s&a|l&(s|a),i=2400959708):(r=s^a^l,i=3395469782);const t=(o<<5|o>>>27)+r+h+i+n[e]&4294967295;h=l,l=a,a=4294967295&(s<<30|s>>>2),s=o,o=t;}this.chain_[0]=this.chain_[0]+o&4294967295,this.chain_[1]=this.chain_[1]+s&4294967295,this.chain_[2]=this.chain_[2]+a&4294967295,this.chain_[3]=this.chain_[3]+l&4294967295,this.chain_[4]=this.chain_[4]+h&4294967295;}update(e,t){if(null==e)return;void 0===t&&(t=e.length);const n=t-this.blockSize;let r=0;const i=this.buf_;let o=this.inbuf_;for(;r<t;){if(0===o)for(;r<=n;)this.compress_(e,r),r+=this.blockSize;if("string"==typeof e){for(;r<t;)if(i[o]=e.charCodeAt(r),++o,++r,o===this.blockSize){this.compress_(i),o=0;break}}else for(;r<t;)if(i[o]=e[r],++o,++r,o===this.blockSize){this.compress_(i),o=0;break}}this.inbuf_=o,this.total_+=t;}digest(){const e=[];let t=8*this.total_;this.inbuf_<56?this.update(this.pad_,56-this.inbuf_):this.update(this.pad_,this.blockSize-(this.inbuf_-56));for(let e=this.blockSize-1;e>=56;e--)this.buf_[e]=255&t,t/=256;this.compress_(this.buf_);let n=0;for(let t=0;t<5;t++)for(let r=24;r>=0;r-=8)e[n]=this.chain_[t]>>r&255,++n;return e}}function errorPrefix(e,t){return `${e} failed: ${t} argument `}const stringLength=function(e){let t=0;for(let n=0;n<e.length;n++){const r=e.charCodeAt(n);r<128?t++:r<2048?t+=2:r>=55296&&r<=56319?(t+=4,n++):t+=3;}return t};function getModularInstance(e){return e&&e._delegate?e._delegate:e}class Component{constructor(e,t,n){this.name=e,this.instanceFactory=t,this.type=n,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null;}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}}var a;!function(e){e[e.DEBUG=0]="DEBUG",e[e.VERBOSE=1]="VERBOSE",e[e.INFO=2]="INFO",e[e.WARN=3]="WARN",e[e.ERROR=4]="ERROR",e[e.SILENT=5]="SILENT";}(a||(a={}));const l={debug:a.DEBUG,verbose:a.VERBOSE,info:a.INFO,warn:a.WARN,error:a.ERROR,silent:a.SILENT},h=a.INFO,c={[a.DEBUG]:"log",[a.VERBOSE]:"log",[a.INFO]:"info",[a.WARN]:"warn",[a.ERROR]:"error"},defaultLogHandler=(e,t,...n)=>{if(t<e.logLevel)return;const r=(new Date).toISOString(),i=c[t];if(!i)throw new Error(`Attempted to log a message with an invalid logType (value: ${t})`);console[i](`[${r}]  ${e.name}:`,...n);};const d="@firebase/database";let u="";function setSDKVersion(e){u=e;}class DOMStorageWrapper{constructor(e){this.domStorage_=e,this.prefix_="firebase:";}set(e,t){null==t?this.domStorage_.removeItem(this.prefixedName_(e)):this.domStorage_.setItem(this.prefixedName_(e),stringify(t));}get(e){const t=this.domStorage_.getItem(this.prefixedName_(e));return null==t?null:jsonEval(t)}remove(e){this.domStorage_.removeItem(this.prefixedName_(e));}prefixedName_(e){return this.prefix_+e}toString(){return this.domStorage_.toString()}}class MemoryStorage{constructor(){this.cache_={},this.isInMemoryStorage=!0;}set(e,t){null==t?delete this.cache_[e]:this.cache_[e]=t;}get(e){return contains(this.cache_,e)?this.cache_[e]:null}remove(e){delete this.cache_[e];}}const createStoragefor=function(e){try{if("undefined"!=typeof window&&void 0!==window[e]){const t=window[e];return t.setItem("firebase:sentinel","cache"),t.removeItem("firebase:sentinel"),new DOMStorageWrapper(t)}}catch(e){}return new MemoryStorage},p=createStoragefor("localStorage"),_=createStoragefor("sessionStorage"),m=new class Logger{constructor(e){this.name=e,this._logLevel=h,this._logHandler=defaultLogHandler,this._userLogHandler=null;}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in a))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e;}setLogLevel(e){this._logLevel="string"==typeof e?l[e]:e;}get logHandler(){return this._logHandler}set logHandler(e){if("function"!=typeof e)throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e;}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e;}debug(...e){this._userLogHandler&&this._userLogHandler(this,a.DEBUG,...e),this._logHandler(this,a.DEBUG,...e);}log(...e){this._userLogHandler&&this._userLogHandler(this,a.VERBOSE,...e),this._logHandler(this,a.VERBOSE,...e);}info(...e){this._userLogHandler&&this._userLogHandler(this,a.INFO,...e),this._logHandler(this,a.INFO,...e);}warn(...e){this._userLogHandler&&this._userLogHandler(this,a.WARN,...e),this._logHandler(this,a.WARN,...e);}error(...e){this._userLogHandler&&this._userLogHandler(this,a.ERROR,...e),this._logHandler(this,a.ERROR,...e);}}("@firebase/database"),f=function(){let e=1;return function(){return e++}}(),sha1=function(e){const t=function(e){const t=[];let n=0;for(let r=0;r<e.length;r++){let i=e.charCodeAt(r);if(i>=55296&&i<=56319){const t=i-55296;r++,assert(r<e.length,"Surrogate pair missing trail surrogate."),i=65536+(t<<10)+(e.charCodeAt(r)-56320);}i<128?t[n++]=i:i<2048?(t[n++]=i>>6|192,t[n++]=63&i|128):i<65536?(t[n++]=i>>12|224,t[n++]=i>>6&63|128,t[n++]=63&i|128):(t[n++]=i>>18|240,t[n++]=i>>12&63|128,t[n++]=i>>6&63|128,t[n++]=63&i|128);}return t}(e),n=new Sha1;n.update(t);const r=n.digest();return s.encodeByteArray(r)},buildLogMessage_=function(...e){let t="";for(let n=0;n<e.length;n++){const r=e[n];Array.isArray(r)||r&&"object"==typeof r&&"number"==typeof r.length?t+=buildLogMessage_.apply(null,r):t+="object"==typeof r?stringify(r):r,t+=" ";}return t};let y=null,g$1=!0;const enableLogging$1=function(e,t){assert(!t||!0===e||!1===e,"Can't turn on custom loggers persistently."),!0===e?(m.logLevel=a.VERBOSE,y=m.log.bind(m),t&&_.set("logging_enabled",!0)):"function"==typeof e?y=e:(y=null,_.remove("logging_enabled"));},log=function(...e){if(!0===g$1&&(g$1=!1,null===y&&!0===_.get("logging_enabled")&&enableLogging$1(!0)),y){const t=buildLogMessage_.apply(null,e);y(t);}},logWrapper=function(e){return function(...t){log(e,...t);}},error=function(...e){const t="FIREBASE INTERNAL ERROR: "+buildLogMessage_(...e);m.error(t);},fatal=function(...e){const t=`FIREBASE FATAL ERROR: ${buildLogMessage_(...e)}`;throw m.error(t),new Error(t)},warn=function(...e){const t="FIREBASE WARNING: "+buildLogMessage_(...e);m.warn(t);},isInvalidJSONNumber=function(e){return "number"==typeof e&&(e!=e||e===Number.POSITIVE_INFINITY||e===Number.NEGATIVE_INFINITY)},v="[MIN_NAME]",C="[MAX_NAME]",nameCompare=function(e,t){if(e===t)return 0;if(e===v||t===C)return -1;if(t===v||e===C)return 1;{const n=tryParseInt(e),r=tryParseInt(t);return null!==n?null!==r?n-r==0?e.length-t.length:n-r:-1:null!==r?1:e<t?-1:1}},stringCompare=function(e,t){return e===t?0:e<t?-1:1},requireKey=function(e,t){if(t&&e in t)return t[e];throw new Error("Missing required key ("+e+") in object: "+stringify(t))},ObjectToUniqueKey=function(e){if("object"!=typeof e||null===e)return stringify(e);const t=[];for(const n in e)t.push(n);t.sort();let n="{";for(let r=0;r<t.length;r++)0!==r&&(n+=","),n+=stringify(t[r]),n+=":",n+=ObjectToUniqueKey(e[t[r]]);return n+="}",n},splitStringBySize=function(e,t){const n=e.length;if(n<=t)return [e];const r=[];for(let i=0;i<n;i+=t)i+t>n?r.push(e.substring(i,n)):r.push(e.substring(i,i+t));return r};function each(e,t){for(const n in e)e.hasOwnProperty(n)&&t(n,e[n]);}const doubleToIEEE754String=function(e){assert(!isInvalidJSONNumber(e),"Invalid JSON number");const t=1023;let n,r,i,o,s;0===e?(r=0,i=0,n=1/e==-1/0?1:0):(n=e<0,(e=Math.abs(e))>=Math.pow(2,-1022)?(o=Math.min(Math.floor(Math.log(e)/Math.LN2),t),r=o+t,i=Math.round(e*Math.pow(2,52-o)-Math.pow(2,52))):(r=0,i=Math.round(e/Math.pow(2,-1074))));const a=[];for(s=52;s;s-=1)a.push(i%2?1:0),i=Math.floor(i/2);for(s=11;s;s-=1)a.push(r%2?1:0),r=Math.floor(r/2);a.push(n?1:0),a.reverse();const l=a.join("");let h="";for(s=0;s<64;s+=8){let e=parseInt(l.substr(s,8),2).toString(16);1===e.length&&(e="0"+e),h+=e;}return h.toLowerCase()};const w=new RegExp("^-?(0*)\\d{1,10}$"),tryParseInt=function(e){if(w.test(e)){const t=Number(e);if(t>=-2147483648&&t<=2147483647)return t}return null},exceptionGuard=function(e){try{e();}catch(e){setTimeout((()=>{const t=e.stack||"";throw warn("Exception was thrown by user callback.",t),e}),Math.floor(0));}},setTimeoutNonBlocking=function(e,t){const n=setTimeout(e,t);return "number"==typeof n&&"undefined"!=typeof Deno&&Deno.unrefTimer?Deno.unrefTimer(n):"object"==typeof n&&n.unref&&n.unref(),n};class AppCheckTokenProvider{constructor(e,t){this.appName_=e,this.appCheckProvider=t,this.appCheck=null==t?void 0:t.getImmediate({optional:!0}),this.appCheck||null==t||t.get().then((e=>this.appCheck=e));}getToken(e){return this.appCheck?this.appCheck.getToken(e):new Promise(((t,n)=>{setTimeout((()=>{this.appCheck?this.getToken(e).then(t,n):t(null);}),0);}))}addTokenChangeListener(e){var t;null===(t=this.appCheckProvider)||void 0===t||t.get().then((t=>t.addTokenListener(e)));}notifyForInvalidToken(){warn(`Provided AppCheck credentials for the app named "${this.appName_}" are invalid. This usually indicates your app was not initialized correctly.`);}}class FirebaseAuthTokenProvider{constructor(e,t,n){this.appName_=e,this.firebaseOptions_=t,this.authProvider_=n,this.auth_=null,this.auth_=n.getImmediate({optional:!0}),this.auth_||n.onInit((e=>this.auth_=e));}getToken(e){return this.auth_?this.auth_.getToken(e).catch((e=>e&&"auth/token-not-initialized"===e.code?(log("Got auth/token-not-initialized error.  Treating as null token."),null):Promise.reject(e))):new Promise(((t,n)=>{setTimeout((()=>{this.auth_?this.getToken(e).then(t,n):t(null);}),0);}))}addTokenChangeListener(e){this.auth_?this.auth_.addAuthTokenListener(e):this.authProvider_.get().then((t=>t.addAuthTokenListener(e)));}removeTokenChangeListener(e){this.authProvider_.get().then((t=>t.removeAuthTokenListener(e)));}notifyForInvalidToken(){let e='Provided authentication credentials for the app named "'+this.appName_+'" are invalid. This usually indicates your app was not initialized correctly. ';"credential"in this.firebaseOptions_?e+='Make sure the "credential" property provided to initializeApp() is authorized to access the specified "databaseURL" and is from the correct project.':"serviceAccount"in this.firebaseOptions_?e+='Make sure the "serviceAccount" property provided to initializeApp() is authorized to access the specified "databaseURL" and is from the correct project.':e+='Make sure the "apiKey" and "databaseURL" properties provided to initializeApp() match the values provided for your app at https://console.firebase.google.com/.',warn(e);}}class EmulatorTokenProvider{constructor(e){this.accessToken=e;}getToken(e){return Promise.resolve({accessToken:this.accessToken})}addTokenChangeListener(e){e(this.accessToken);}removeTokenChangeListener(e){}notifyForInvalidToken(){}}EmulatorTokenProvider.OWNER="owner";const T=/(console\.firebase|firebase-console-\w+\.corp|firebase\.corp)\.google\.com/;class RepoInfo{constructor(e,t,n,r,i=!1,o="",s=!1,a=!1){this.secure=t,this.namespace=n,this.webSocketOnly=r,this.nodeAdmin=i,this.persistenceKey=o,this.includeNamespaceInQueryParams=s,this.isUsingEmulator=a,this._host=e.toLowerCase(),this._domain=this._host.substr(this._host.indexOf(".")+1),this.internalHost=p.get("host:"+e)||this._host;}isCacheableHost(){return "s-"===this.internalHost.substr(0,2)}isCustomHost(){return "firebaseio.com"!==this._domain&&"firebaseio-demo.com"!==this._domain}get host(){return this._host}set host(e){e!==this.internalHost&&(this.internalHost=e,this.isCacheableHost()&&p.set("host:"+this._host,this.internalHost));}toString(){let e=this.toURLString();return this.persistenceKey&&(e+="<"+this.persistenceKey+">"),e}toURLString(){const e=this.secure?"https://":"http://",t=this.includeNamespaceInQueryParams?`?ns=${this.namespace}`:"";return `${e}${this.host}/${t}`}}function repoInfoConnectionURL(e,t,n){let r;if(assert("string"==typeof t,"typeof type must == string"),assert("object"==typeof n,"typeof params must == object"),"websocket"===t)r=(e.secure?"wss://":"ws://")+e.internalHost+"/.ws?";else {if("long_polling"!==t)throw new Error("Unknown connection type: "+t);r=(e.secure?"https://":"http://")+e.internalHost+"/.lp?";}(function repoInfoNeedsQueryParam(e){return e.host!==e.internalHost||e.isCustomHost()||e.includeNamespaceInQueryParams})(e)&&(n.ns=e.namespace);const i=[];return each(n,((e,t)=>{i.push(e+"="+t);})),r+i.join("&")}class StatsCollection{constructor(){this.counters_={};}incrementCounter(e,t=1){contains(this.counters_,e)||(this.counters_[e]=0),this.counters_[e]+=t;}get(){return deepCopy(this.counters_)}}const E={},S={};function statsManagerGetCollection(e){const t=e.toString();return E[t]||(E[t]=new StatsCollection),E[t]}class PacketReceiver{constructor(e){this.onMessage_=e,this.pendingResponses=[],this.currentResponseNum=0,this.closeAfterResponse=-1,this.onClose=null;}closeAfter(e,t){this.closeAfterResponse=e,this.onClose=t,this.closeAfterResponse<this.currentResponseNum&&(this.onClose(),this.onClose=null);}handleResponse(e,t){for(this.pendingResponses[e]=t;this.pendingResponses[this.currentResponseNum];){const e=this.pendingResponses[this.currentResponseNum];delete this.pendingResponses[this.currentResponseNum];for(let t=0;t<e.length;++t)e[t]&&exceptionGuard((()=>{this.onMessage_(e[t]);}));if(this.currentResponseNum===this.closeAfterResponse){this.onClose&&(this.onClose(),this.onClose=null);break}this.currentResponseNum++;}}}class BrowserPollConnection{constructor(e,t,n,r,i,o,s){this.connId=e,this.repoInfo=t,this.applicationId=n,this.appCheckToken=r,this.authToken=i,this.transportSessionId=o,this.lastSessionId=s,this.bytesSent=0,this.bytesReceived=0,this.everConnected_=!1,this.log_=logWrapper(e),this.stats_=statsManagerGetCollection(t),this.urlFn=e=>(this.appCheckToken&&(e.ac=this.appCheckToken),repoInfoConnectionURL(t,"long_polling",e));}open(e,t){this.curSegmentNum=0,this.onDisconnect_=t,this.myPacketOrderer=new PacketReceiver(e),this.isClosed_=!1,this.connectTimeoutTimer_=setTimeout((()=>{this.log_("Timed out trying to connect."),this.onClosed_(),this.connectTimeoutTimer_=null;}),Math.floor(3e4)),function(e){if("complete"===document.readyState)e();else {let t=!1;const wrappedFn=function(){document.body?t||(t=!0,e()):setTimeout(wrappedFn,Math.floor(10));};document.addEventListener?(document.addEventListener("DOMContentLoaded",wrappedFn,!1),window.addEventListener("load",wrappedFn,!1)):document.attachEvent&&(document.attachEvent("onreadystatechange",(()=>{"complete"===document.readyState&&wrappedFn();})),window.attachEvent("onload",wrappedFn));}}((()=>{if(this.isClosed_)return;this.scriptTagHolder=new FirebaseIFrameScriptHolder(((...e)=>{const[t,n,r,i,o]=e;if(this.incrementIncomingBytes_(e),this.scriptTagHolder)if(this.connectTimeoutTimer_&&(clearTimeout(this.connectTimeoutTimer_),this.connectTimeoutTimer_=null),this.everConnected_=!0,"start"===t)this.id=n,this.password=r;else {if("close"!==t)throw new Error("Unrecognized command received: "+t);n?(this.scriptTagHolder.sendNewPolls=!1,this.myPacketOrderer.closeAfter(n,(()=>{this.onClosed_();}))):this.onClosed_();}}),((...e)=>{const[t,n]=e;this.incrementIncomingBytes_(e),this.myPacketOrderer.handleResponse(t,n);}),(()=>{this.onClosed_();}),this.urlFn);const e={start:"t"};e.ser=Math.floor(1e8*Math.random()),this.scriptTagHolder.uniqueCallbackIdentifier&&(e.cb=this.scriptTagHolder.uniqueCallbackIdentifier),e.v="5",this.transportSessionId&&(e.s=this.transportSessionId),this.lastSessionId&&(e.ls=this.lastSessionId),this.applicationId&&(e.p=this.applicationId),this.appCheckToken&&(e.ac=this.appCheckToken),"undefined"!=typeof location&&location.hostname&&T.test(location.hostname)&&(e.r="f");const t=this.urlFn(e);this.log_("Connecting via long-poll to "+t),this.scriptTagHolder.addTag(t,(()=>{}));}));}start(){this.scriptTagHolder.startLongPoll(this.id,this.password),this.addDisconnectPingFrame(this.id,this.password);}static forceAllow(){BrowserPollConnection.forceAllow_=!0;}static forceDisallow(){BrowserPollConnection.forceDisallow_=!0;}static isAvailable(){return !!BrowserPollConnection.forceAllow_||!(BrowserPollConnection.forceDisallow_||"undefined"==typeof document||null==document.createElement||"object"==typeof window&&window.chrome&&window.chrome.extension&&!/^chrome/.test(window.location.href)||"object"==typeof Windows&&"object"==typeof Windows.UI)}markConnectionHealthy(){}shutdown_(){this.isClosed_=!0,this.scriptTagHolder&&(this.scriptTagHolder.close(),this.scriptTagHolder=null),this.myDisconnFrame&&(document.body.removeChild(this.myDisconnFrame),this.myDisconnFrame=null),this.connectTimeoutTimer_&&(clearTimeout(this.connectTimeoutTimer_),this.connectTimeoutTimer_=null);}onClosed_(){this.isClosed_||(this.log_("Longpoll is closing itself"),this.shutdown_(),this.onDisconnect_&&(this.onDisconnect_(this.everConnected_),this.onDisconnect_=null));}close(){this.isClosed_||(this.log_("Longpoll is being closed."),this.shutdown_());}send(e){const t=stringify(e);this.bytesSent+=t.length,this.stats_.incrementCounter("bytes_sent",t.length);const n=base64Encode(t),r=splitStringBySize(n,1840);for(let e=0;e<r.length;e++)this.scriptTagHolder.enqueueSegment(this.curSegmentNum,r.length,r[e]),this.curSegmentNum++;}addDisconnectPingFrame(e,t){this.myDisconnFrame=document.createElement("iframe");const n={dframe:"t"};n.id=e,n.pw=t,this.myDisconnFrame.src=this.urlFn(n),this.myDisconnFrame.style.display="none",document.body.appendChild(this.myDisconnFrame);}incrementIncomingBytes_(e){const t=stringify(e).length;this.bytesReceived+=t,this.stats_.incrementCounter("bytes_received",t);}}class FirebaseIFrameScriptHolder{constructor(e,t,n,r){this.onDisconnect=n,this.urlFn=r,this.outstandingRequests=new Set,this.pendingSegs=[],this.currentSerial=Math.floor(1e8*Math.random()),this.sendNewPolls=!0;{this.uniqueCallbackIdentifier=f(),window["pLPCommand"+this.uniqueCallbackIdentifier]=e,window["pRTLPCB"+this.uniqueCallbackIdentifier]=t,this.myIFrame=FirebaseIFrameScriptHolder.createIFrame_();let n="";if(this.myIFrame.src&&"javascript:"===this.myIFrame.src.substr(0,"javascript:".length)){n='<script>document.domain="'+document.domain+'";<\/script>';}const r="<html><body>"+n+"</body></html>";try{this.myIFrame.doc.open(),this.myIFrame.doc.write(r),this.myIFrame.doc.close();}catch(e){log("frame writing exception"),e.stack&&log(e.stack),log(e);}}}static createIFrame_(){const e=document.createElement("iframe");if(e.style.display="none",!document.body)throw "Document body has not initialized. Wait to initialize Firebase until after the document is ready.";document.body.appendChild(e);try{e.contentWindow.document||log("No IE domain setting required");}catch(t){const n=document.domain;e.src="javascript:void((function(){document.open();document.domain='"+n+"';document.close();})())";}return e.contentDocument?e.doc=e.contentDocument:e.contentWindow?e.doc=e.contentWindow.document:e.document&&(e.doc=e.document),e}close(){this.alive=!1,this.myIFrame&&(this.myIFrame.doc.body.textContent="",setTimeout((()=>{null!==this.myIFrame&&(document.body.removeChild(this.myIFrame),this.myIFrame=null);}),Math.floor(0)));const e=this.onDisconnect;e&&(this.onDisconnect=null,e());}startLongPoll(e,t){for(this.myID=e,this.myPW=t,this.alive=!0;this.newRequest_(););}newRequest_(){if(this.alive&&this.sendNewPolls&&this.outstandingRequests.size<(this.pendingSegs.length>0?2:1)){this.currentSerial++;const e={};e.id=this.myID,e.pw=this.myPW,e.ser=this.currentSerial;let t=this.urlFn(e),n="",r=0;for(;this.pendingSegs.length>0;){if(!(this.pendingSegs[0].d.length+30+n.length<=1870))break;{const e=this.pendingSegs.shift();n=n+"&seg"+r+"="+e.seg+"&ts"+r+"="+e.ts+"&d"+r+"="+e.d,r++;}}return t+=n,this.addLongPollTag_(t,this.currentSerial),!0}return !1}enqueueSegment(e,t,n){this.pendingSegs.push({seg:e,ts:t,d:n}),this.alive&&this.newRequest_();}addLongPollTag_(e,t){this.outstandingRequests.add(t);const doNewRequest=()=>{this.outstandingRequests.delete(t),this.newRequest_();},n=setTimeout(doNewRequest,Math.floor(25e3));this.addTag(e,(()=>{clearTimeout(n),doNewRequest();}));}addTag(e,t){setTimeout((()=>{try{if(!this.sendNewPolls)return;const n=this.myIFrame.doc.createElement("script");n.type="text/javascript",n.async=!0,n.src=e,n.onload=n.onreadystatechange=function(){const e=n.readyState;e&&"loaded"!==e&&"complete"!==e||(n.onload=n.onreadystatechange=null,n.parentNode&&n.parentNode.removeChild(n),t());},n.onerror=()=>{log("Long-poll script failed to load: "+e),this.sendNewPolls=!1,this.close();},this.myIFrame.doc.body.appendChild(n);}catch(e){}}),Math.floor(1));}}let P=null;"undefined"!=typeof MozWebSocket?P=MozWebSocket:"undefined"!=typeof WebSocket&&(P=WebSocket);class WebSocketConnection{constructor(e,t,n,r,i,o,s){this.connId=e,this.applicationId=n,this.appCheckToken=r,this.authToken=i,this.keepaliveTimer=null,this.frames=null,this.totalFrames=0,this.bytesSent=0,this.bytesReceived=0,this.log_=logWrapper(this.connId),this.stats_=statsManagerGetCollection(t),this.connURL=WebSocketConnection.connectionURL_(t,o,s,r,n),this.nodeAdmin=t.nodeAdmin;}static connectionURL_(e,t,n,r,i){const o={v:"5"};return "undefined"!=typeof location&&location.hostname&&T.test(location.hostname)&&(o.r="f"),t&&(o.s=t),n&&(o.ls=n),r&&(o.ac=r),i&&(o.p=i),repoInfoConnectionURL(e,"websocket",o)}open(e,t){this.onDisconnect=t,this.onMessage=e,this.log_("Websocket connecting to "+this.connURL),this.everConnected_=!1,p.set("previous_websocket_failure",!0);try{let e;isNodeSdk(),this.mySock=new P(this.connURL,[],e);}catch(e){this.log_("Error instantiating WebSocket.");const t=e.message||e.data;return t&&this.log_(t),void this.onClosed_()}this.mySock.onopen=()=>{this.log_("Websocket connected."),this.everConnected_=!0;},this.mySock.onclose=()=>{this.log_("Websocket connection was disconnected."),this.mySock=null,this.onClosed_();},this.mySock.onmessage=e=>{this.handleIncomingFrame(e);},this.mySock.onerror=e=>{this.log_("WebSocket error.  Closing connection.");const t=e.message||e.data;t&&this.log_(t),this.onClosed_();};}start(){}static forceDisallow(){WebSocketConnection.forceDisallow_=!0;}static isAvailable(){let e=!1;if("undefined"!=typeof navigator&&navigator.userAgent){const t=/Android ([0-9]{0,}\.[0-9]{0,})/,n=navigator.userAgent.match(t);n&&n.length>1&&parseFloat(n[1])<4.4&&(e=!0);}return !e&&null!==P&&!WebSocketConnection.forceDisallow_}static previouslyFailed(){return p.isInMemoryStorage||!0===p.get("previous_websocket_failure")}markConnectionHealthy(){p.remove("previous_websocket_failure");}appendFrame_(e){if(this.frames.push(e),this.frames.length===this.totalFrames){const e=this.frames.join("");this.frames=null;const t=jsonEval(e);this.onMessage(t);}}handleNewFrameCount_(e){this.totalFrames=e,this.frames=[];}extractFrameCount_(e){if(assert(null===this.frames,"We already have a frame buffer"),e.length<=6){const t=Number(e);if(!isNaN(t))return this.handleNewFrameCount_(t),null}return this.handleNewFrameCount_(1),e}handleIncomingFrame(e){if(null===this.mySock)return;const t=e.data;if(this.bytesReceived+=t.length,this.stats_.incrementCounter("bytes_received",t.length),this.resetKeepAlive(),null!==this.frames)this.appendFrame_(t);else {const e=this.extractFrameCount_(t);null!==e&&this.appendFrame_(e);}}send(e){this.resetKeepAlive();const t=stringify(e);this.bytesSent+=t.length,this.stats_.incrementCounter("bytes_sent",t.length);const n=splitStringBySize(t,16384);n.length>1&&this.sendString_(String(n.length));for(let e=0;e<n.length;e++)this.sendString_(n[e]);}shutdown_(){this.isClosed_=!0,this.keepaliveTimer&&(clearInterval(this.keepaliveTimer),this.keepaliveTimer=null),this.mySock&&(this.mySock.close(),this.mySock=null);}onClosed_(){this.isClosed_||(this.log_("WebSocket is closing itself"),this.shutdown_(),this.onDisconnect&&(this.onDisconnect(this.everConnected_),this.onDisconnect=null));}close(){this.isClosed_||(this.log_("WebSocket is being closed"),this.shutdown_());}resetKeepAlive(){clearInterval(this.keepaliveTimer),this.keepaliveTimer=setInterval((()=>{this.mySock&&this.sendString_("0"),this.resetKeepAlive();}),Math.floor(45e3));}sendString_(e){try{this.mySock.send(e);}catch(e){this.log_("Exception thrown from WebSocket.send():",e.message||e.data,"Closing connection."),setTimeout(this.onClosed_.bind(this),0);}}}WebSocketConnection.responsesRequiredToBeHealthy=2,WebSocketConnection.healthyTimeout=3e4;class TransportManager{constructor(e){this.initTransports_(e);}static get ALL_TRANSPORTS(){return [BrowserPollConnection,WebSocketConnection]}static get IS_TRANSPORT_INITIALIZED(){return this.globalTransportInitialized_}initTransports_(e){const t=WebSocketConnection&&WebSocketConnection.isAvailable();let n=t&&!WebSocketConnection.previouslyFailed();if(e.webSocketOnly&&(t||warn("wss:// URL used, but browser isn't known to support websockets.  Trying anyway."),n=!0),n)this.transports_=[WebSocketConnection];else {const e=this.transports_=[];for(const t of TransportManager.ALL_TRANSPORTS)t&&t.isAvailable()&&e.push(t);TransportManager.globalTransportInitialized_=!0;}}initialTransport(){if(this.transports_.length>0)return this.transports_[0];throw new Error("No transports available")}upgradeTransport(){return this.transports_.length>1?this.transports_[1]:null}}TransportManager.globalTransportInitialized_=!1;class Connection{constructor(e,t,n,r,i,o,s,a,l,h){this.id=e,this.repoInfo_=t,this.applicationId_=n,this.appCheckToken_=r,this.authToken_=i,this.onMessage_=o,this.onReady_=s,this.onDisconnect_=a,this.onKill_=l,this.lastSessionId=h,this.connectionCount=0,this.pendingDataMessages=[],this.state_=0,this.log_=logWrapper("c:"+this.id+":"),this.transportManager_=new TransportManager(t),this.log_("Connection created"),this.start_();}start_(){const e=this.transportManager_.initialTransport();this.conn_=new e(this.nextTransportId_(),this.repoInfo_,this.applicationId_,this.appCheckToken_,this.authToken_,null,this.lastSessionId),this.primaryResponsesRequired_=e.responsesRequiredToBeHealthy||0;const t=this.connReceiver_(this.conn_),n=this.disconnReceiver_(this.conn_);this.tx_=this.conn_,this.rx_=this.conn_,this.secondaryConn_=null,this.isHealthy_=!1,setTimeout((()=>{this.conn_&&this.conn_.open(t,n);}),Math.floor(0));const r=e.healthyTimeout||0;r>0&&(this.healthyTimeout_=setTimeoutNonBlocking((()=>{this.healthyTimeout_=null,this.isHealthy_||(this.conn_&&this.conn_.bytesReceived>102400?(this.log_("Connection exceeded healthy timeout but has received "+this.conn_.bytesReceived+" bytes.  Marking connection healthy."),this.isHealthy_=!0,this.conn_.markConnectionHealthy()):this.conn_&&this.conn_.bytesSent>10240?this.log_("Connection exceeded healthy timeout but has sent "+this.conn_.bytesSent+" bytes.  Leaving connection alive."):(this.log_("Closing unhealthy connection after timeout."),this.close()));}),Math.floor(r)));}nextTransportId_(){return "c:"+this.id+":"+this.connectionCount++}disconnReceiver_(e){return t=>{e===this.conn_?this.onConnectionLost_(t):e===this.secondaryConn_?(this.log_("Secondary connection lost."),this.onSecondaryConnectionLost_()):this.log_("closing an old connection");}}connReceiver_(e){return t=>{2!==this.state_&&(e===this.rx_?this.onPrimaryMessageReceived_(t):e===this.secondaryConn_?this.onSecondaryMessageReceived_(t):this.log_("message on old connection"));}}sendRequest(e){const t={t:"d",d:e};this.sendData_(t);}tryCleanupConnection(){this.tx_===this.secondaryConn_&&this.rx_===this.secondaryConn_&&(this.log_("cleaning up and promoting a connection: "+this.secondaryConn_.connId),this.conn_=this.secondaryConn_,this.secondaryConn_=null);}onSecondaryControl_(e){if("t"in e){const t=e.t;"a"===t?this.upgradeIfSecondaryHealthy_():"r"===t?(this.log_("Got a reset on secondary, closing it"),this.secondaryConn_.close(),this.tx_!==this.secondaryConn_&&this.rx_!==this.secondaryConn_||this.close()):"o"===t&&(this.log_("got pong on secondary."),this.secondaryResponsesRequired_--,this.upgradeIfSecondaryHealthy_());}}onSecondaryMessageReceived_(e){const t=requireKey("t",e),n=requireKey("d",e);if("c"===t)this.onSecondaryControl_(n);else {if("d"!==t)throw new Error("Unknown protocol layer: "+t);this.pendingDataMessages.push(n);}}upgradeIfSecondaryHealthy_(){this.secondaryResponsesRequired_<=0?(this.log_("Secondary connection is healthy."),this.isHealthy_=!0,this.secondaryConn_.markConnectionHealthy(),this.proceedWithUpgrade_()):(this.log_("sending ping on secondary."),this.secondaryConn_.send({t:"c",d:{t:"p",d:{}}}));}proceedWithUpgrade_(){this.secondaryConn_.start(),this.log_("sending client ack on secondary"),this.secondaryConn_.send({t:"c",d:{t:"a",d:{}}}),this.log_("Ending transmission on primary"),this.conn_.send({t:"c",d:{t:"n",d:{}}}),this.tx_=this.secondaryConn_,this.tryCleanupConnection();}onPrimaryMessageReceived_(e){const t=requireKey("t",e),n=requireKey("d",e);"c"===t?this.onControl_(n):"d"===t&&this.onDataMessage_(n);}onDataMessage_(e){this.onPrimaryResponse_(),this.onMessage_(e);}onPrimaryResponse_(){this.isHealthy_||(this.primaryResponsesRequired_--,this.primaryResponsesRequired_<=0&&(this.log_("Primary connection is healthy."),this.isHealthy_=!0,this.conn_.markConnectionHealthy()));}onControl_(e){const t=requireKey("t",e);if("d"in e){const n=e.d;if("h"===t){const e=Object.assign({},n);this.repoInfo_.isUsingEmulator&&(e.h=this.repoInfo_.host),this.onHandshake_(e);}else if("n"===t){this.log_("recvd end transmission on primary"),this.rx_=this.secondaryConn_;for(let e=0;e<this.pendingDataMessages.length;++e)this.onDataMessage_(this.pendingDataMessages[e]);this.pendingDataMessages=[],this.tryCleanupConnection();}else "s"===t?this.onConnectionShutdown_(n):"r"===t?this.onReset_(n):"e"===t?error("Server Error: "+n):"o"===t?(this.log_("got pong on primary."),this.onPrimaryResponse_(),this.sendPingOnPrimaryIfNecessary_()):error("Unknown control packet command: "+t);}}onHandshake_(e){const t=e.ts,n=e.v,r=e.h;this.sessionId=e.s,this.repoInfo_.host=r,0===this.state_&&(this.conn_.start(),this.onConnectionEstablished_(this.conn_,t),"5"!==n&&warn("Protocol version mismatch detected"),this.tryStartUpgrade_());}tryStartUpgrade_(){const e=this.transportManager_.upgradeTransport();e&&this.startUpgrade_(e);}startUpgrade_(e){this.secondaryConn_=new e(this.nextTransportId_(),this.repoInfo_,this.applicationId_,this.appCheckToken_,this.authToken_,this.sessionId),this.secondaryResponsesRequired_=e.responsesRequiredToBeHealthy||0;const t=this.connReceiver_(this.secondaryConn_),n=this.disconnReceiver_(this.secondaryConn_);this.secondaryConn_.open(t,n),setTimeoutNonBlocking((()=>{this.secondaryConn_&&(this.log_("Timed out trying to upgrade."),this.secondaryConn_.close());}),Math.floor(6e4));}onReset_(e){this.log_("Reset packet received.  New host: "+e),this.repoInfo_.host=e,1===this.state_?this.close():(this.closeConnections_(),this.start_());}onConnectionEstablished_(e,t){this.log_("Realtime connection established."),this.conn_=e,this.state_=1,this.onReady_&&(this.onReady_(t,this.sessionId),this.onReady_=null),0===this.primaryResponsesRequired_?(this.log_("Primary connection is healthy."),this.isHealthy_=!0):setTimeoutNonBlocking((()=>{this.sendPingOnPrimaryIfNecessary_();}),Math.floor(5e3));}sendPingOnPrimaryIfNecessary_(){this.isHealthy_||1!==this.state_||(this.log_("sending ping on primary."),this.sendData_({t:"c",d:{t:"p",d:{}}}));}onSecondaryConnectionLost_(){const e=this.secondaryConn_;this.secondaryConn_=null,this.tx_!==e&&this.rx_!==e||this.close();}onConnectionLost_(e){this.conn_=null,e||0!==this.state_?1===this.state_&&this.log_("Realtime connection lost."):(this.log_("Realtime connection failed."),this.repoInfo_.isCacheableHost()&&(p.remove("host:"+this.repoInfo_.host),this.repoInfo_.internalHost=this.repoInfo_.host)),this.close();}onConnectionShutdown_(e){this.log_("Connection shutdown command received. Shutting down..."),this.onKill_&&(this.onKill_(e),this.onKill_=null),this.onDisconnect_=null,this.close();}sendData_(e){if(1!==this.state_)throw "Connection is not connected";this.tx_.send(e);}close(){2!==this.state_&&(this.log_("Closing realtime connection."),this.state_=2,this.closeConnections_(),this.onDisconnect_&&(this.onDisconnect_(),this.onDisconnect_=null));}closeConnections_(){this.log_("Shutting down all connections"),this.conn_&&(this.conn_.close(),this.conn_=null),this.secondaryConn_&&(this.secondaryConn_.close(),this.secondaryConn_=null),this.healthyTimeout_&&(clearTimeout(this.healthyTimeout_),this.healthyTimeout_=null);}}class ServerActions{put(e,t,n,r){}merge(e,t,n,r){}refreshAuthToken(e){}refreshAppCheckToken(e){}onDisconnectPut(e,t,n){}onDisconnectMerge(e,t,n){}onDisconnectCancel(e,t){}reportStats(e){}}class EventEmitter{constructor(e){this.allowedEvents_=e,this.listeners_={},assert(Array.isArray(e)&&e.length>0,"Requires a non-empty array");}trigger(e,...t){if(Array.isArray(this.listeners_[e])){const n=[...this.listeners_[e]];for(let e=0;e<n.length;e++)n[e].callback.apply(n[e].context,t);}}on(e,t,n){this.validateEventType_(e),this.listeners_[e]=this.listeners_[e]||[],this.listeners_[e].push({callback:t,context:n});const r=this.getInitialEvent(e);r&&t.apply(n,r);}off(e,t,n){this.validateEventType_(e);const r=this.listeners_[e]||[];for(let e=0;e<r.length;e++)if(r[e].callback===t&&(!n||n===r[e].context))return void r.splice(e,1)}validateEventType_(e){assert(this.allowedEvents_.find((t=>t===e)),"Unknown event: "+e);}}class OnlineMonitor extends EventEmitter{constructor(){super(["online"]),this.online_=!0,"undefined"==typeof window||void 0===window.addEventListener||isMobileCordova()||(window.addEventListener("online",(()=>{this.online_||(this.online_=!0,this.trigger("online",!0));}),!1),window.addEventListener("offline",(()=>{this.online_&&(this.online_=!1,this.trigger("online",!1));}),!1));}static getInstance(){return new OnlineMonitor}getInitialEvent(e){return assert("online"===e,"Unknown event type: "+e),[this.online_]}currentlyOnline(){return this.online_}}class Path{constructor(e,t){if(void 0===t){this.pieces_=e.split("/");let t=0;for(let e=0;e<this.pieces_.length;e++)this.pieces_[e].length>0&&(this.pieces_[t]=this.pieces_[e],t++);this.pieces_.length=t,this.pieceNum_=0;}else this.pieces_=e,this.pieceNum_=t;}toString(){let e="";for(let t=this.pieceNum_;t<this.pieces_.length;t++)""!==this.pieces_[t]&&(e+="/"+this.pieces_[t]);return e||"/"}}function newEmptyPath(){return new Path("")}function pathGetFront(e){return e.pieceNum_>=e.pieces_.length?null:e.pieces_[e.pieceNum_]}function pathGetLength(e){return e.pieces_.length-e.pieceNum_}function pathPopFront(e){let t=e.pieceNum_;return t<e.pieces_.length&&t++,new Path(e.pieces_,t)}function pathGetBack(e){return e.pieceNum_<e.pieces_.length?e.pieces_[e.pieces_.length-1]:null}function pathSlice(e,t=0){return e.pieces_.slice(e.pieceNum_+t)}function pathParent(e){if(e.pieceNum_>=e.pieces_.length)return null;const t=[];for(let n=e.pieceNum_;n<e.pieces_.length-1;n++)t.push(e.pieces_[n]);return new Path(t,0)}function pathChild(e,t){const n=[];for(let t=e.pieceNum_;t<e.pieces_.length;t++)n.push(e.pieces_[t]);if(t instanceof Path)for(let e=t.pieceNum_;e<t.pieces_.length;e++)n.push(t.pieces_[e]);else {const e=t.split("/");for(let t=0;t<e.length;t++)e[t].length>0&&n.push(e[t]);}return new Path(n,0)}function pathIsEmpty(e){return e.pieceNum_>=e.pieces_.length}function newRelativePath(e,t){const n=pathGetFront(e),r=pathGetFront(t);if(null===n)return t;if(n===r)return newRelativePath(pathPopFront(e),pathPopFront(t));throw new Error("INTERNAL ERROR: innerPath ("+t+") is not within outerPath ("+e+")")}function pathCompare(e,t){const n=pathSlice(e,0),r=pathSlice(t,0);for(let e=0;e<n.length&&e<r.length;e++){const t=nameCompare(n[e],r[e]);if(0!==t)return t}return n.length===r.length?0:n.length<r.length?-1:1}function pathEquals(e,t){if(pathGetLength(e)!==pathGetLength(t))return !1;for(let n=e.pieceNum_,r=t.pieceNum_;n<=e.pieces_.length;n++,r++)if(e.pieces_[n]!==t.pieces_[r])return !1;return !0}function pathContains(e,t){let n=e.pieceNum_,r=t.pieceNum_;if(pathGetLength(e)>pathGetLength(t))return !1;for(;n<e.pieces_.length;){if(e.pieces_[n]!==t.pieces_[r])return !1;++n,++r;}return !0}class ValidationPath{constructor(e,t){this.errorPrefix_=t,this.parts_=pathSlice(e,0),this.byteLength_=Math.max(1,this.parts_.length);for(let e=0;e<this.parts_.length;e++)this.byteLength_+=stringLength(this.parts_[e]);validationPathCheckValid(this);}}function validationPathCheckValid(e){if(e.byteLength_>768)throw new Error(e.errorPrefix_+"has a key path longer than 768 bytes ("+e.byteLength_+").");if(e.parts_.length>32)throw new Error(e.errorPrefix_+"path specified exceeds the maximum depth that can be written (32) or object contains a cycle "+validationPathToErrorString(e))}function validationPathToErrorString(e){return 0===e.parts_.length?"":"in property '"+e.parts_.join(".")+"'"}class VisibilityMonitor extends EventEmitter{constructor(){let e,t;super(["visible"]),"undefined"!=typeof document&&void 0!==document.addEventListener&&(void 0!==document.hidden?(t="visibilitychange",e="hidden"):void 0!==document.mozHidden?(t="mozvisibilitychange",e="mozHidden"):void 0!==document.msHidden?(t="msvisibilitychange",e="msHidden"):void 0!==document.webkitHidden&&(t="webkitvisibilitychange",e="webkitHidden")),this.visible_=!0,t&&document.addEventListener(t,(()=>{const t=!document[e];t!==this.visible_&&(this.visible_=t,this.trigger("visible",t));}),!1);}static getInstance(){return new VisibilityMonitor}getInitialEvent(e){return assert("visible"===e,"Unknown event type: "+e),[this.visible_]}}class PersistentConnection extends ServerActions{constructor(e,t,n,r,i,o,s,a){if(super(),this.repoInfo_=e,this.applicationId_=t,this.onDataUpdate_=n,this.onConnectStatus_=r,this.onServerInfoUpdate_=i,this.authTokenProvider_=o,this.appCheckTokenProvider_=s,this.authOverride_=a,this.id=PersistentConnection.nextPersistentConnectionId_++,this.log_=logWrapper("p:"+this.id+":"),this.interruptReasons_={},this.listens=new Map,this.outstandingPuts_=[],this.outstandingGets_=[],this.outstandingPutCount_=0,this.outstandingGetCount_=0,this.onDisconnectRequestQueue_=[],this.connected_=!1,this.reconnectDelay_=1e3,this.maxReconnectDelay_=3e5,this.securityDebugCallback_=null,this.lastSessionId=null,this.establishConnectionTimer_=null,this.visible_=!1,this.requestCBHash_={},this.requestNumber_=0,this.realtime_=null,this.authToken_=null,this.appCheckToken_=null,this.forceTokenRefresh_=!1,this.invalidAuthTokenCount_=0,this.invalidAppCheckTokenCount_=0,this.firstConnection_=!0,this.lastConnectionAttemptTime_=null,this.lastConnectionEstablishedTime_=null,a&&!isNodeSdk())throw new Error("Auth override specified in options, but not supported on non Node.js platforms");VisibilityMonitor.getInstance().on("visible",this.onVisible_,this),-1===e.host.indexOf("fblocal")&&OnlineMonitor.getInstance().on("online",this.onOnline_,this);}sendRequest(e,t,n){const r=++this.requestNumber_,i={r:r,a:e,b:t};this.log_(stringify(i)),assert(this.connected_,"sendRequest call when we're not connected not allowed."),this.realtime_.sendRequest(i),n&&(this.requestCBHash_[r]=n);}get(e){this.initConnection_();const t=new Deferred,n={action:"g",request:{p:e._path.toString(),q:e._queryObject},onComplete:e=>{const n=e.d;"ok"===e.s?t.resolve(n):t.reject(n);}};this.outstandingGets_.push(n),this.outstandingGetCount_++;const r=this.outstandingGets_.length-1;return this.connected_&&this.sendGet_(r),t.promise}listen(e,t,n,r){this.initConnection_();const i=e._queryIdentifier,o=e._path.toString();this.log_("Listen called for "+o+" "+i),this.listens.has(o)||this.listens.set(o,new Map),assert(e._queryParams.isDefault()||!e._queryParams.loadsAllData(),"listen() called for non-default but complete query"),assert(!this.listens.get(o).has(i),"listen() called twice for same path/queryId.");const s={onComplete:r,hashFn:t,query:e,tag:n};this.listens.get(o).set(i,s),this.connected_&&this.sendListen_(s);}sendGet_(e){const t=this.outstandingGets_[e];this.sendRequest("g",t.request,(n=>{delete this.outstandingGets_[e],this.outstandingGetCount_--,0===this.outstandingGetCount_&&(this.outstandingGets_=[]),t.onComplete&&t.onComplete(n);}));}sendListen_(e){const t=e.query,n=t._path.toString(),r=t._queryIdentifier;this.log_("Listen on "+n+" for "+r);const i={p:n};e.tag&&(i.q=t._queryObject,i.t=e.tag),i.h=e.hashFn(),this.sendRequest("q",i,(i=>{const o=i.d,s=i.s;PersistentConnection.warnOnListenWarnings_(o,t);(this.listens.get(n)&&this.listens.get(n).get(r))===e&&(this.log_("listen response",i),"ok"!==s&&this.removeListen_(n,r),e.onComplete&&e.onComplete(s,o));}));}static warnOnListenWarnings_(e,t){if(e&&"object"==typeof e&&contains(e,"w")){const n=safeGet(e,"w");if(Array.isArray(n)&&~n.indexOf("no_index")){const e='".indexOn": "'+t._queryParams.getIndex().toString()+'"',n=t._path.toString();warn(`Using an unspecified index. Your data will be downloaded and filtered on the client. Consider adding ${e} at ${n} to your security rules for better performance.`);}}}refreshAuthToken(e){this.authToken_=e,this.log_("Auth token refreshed"),this.authToken_?this.tryAuth():this.connected_&&this.sendRequest("unauth",{},(()=>{})),this.reduceReconnectDelayIfAdminCredential_(e);}reduceReconnectDelayIfAdminCredential_(e){(e&&40===e.length||function(e){const t=decode(e).claims;return "object"==typeof t&&!0===t.admin}(e))&&(this.log_("Admin auth credential detected.  Reducing max reconnect time."),this.maxReconnectDelay_=3e4);}refreshAppCheckToken(e){this.appCheckToken_=e,this.log_("App check token refreshed"),this.appCheckToken_?this.tryAppCheck():this.connected_&&this.sendRequest("unappeck",{},(()=>{}));}tryAuth(){if(this.connected_&&this.authToken_){const e=this.authToken_,t=function(e){const t=decode(e).claims;return !!t&&"object"==typeof t&&t.hasOwnProperty("iat")}(e)?"auth":"gauth",n={cred:e};null===this.authOverride_?n.noauth=!0:"object"==typeof this.authOverride_&&(n.authvar=this.authOverride_),this.sendRequest(t,n,(t=>{const n=t.s,r=t.d||"error";this.authToken_===e&&("ok"===n?this.invalidAuthTokenCount_=0:this.onAuthRevoked_(n,r));}));}}tryAppCheck(){this.connected_&&this.appCheckToken_&&this.sendRequest("appcheck",{token:this.appCheckToken_},(e=>{const t=e.s,n=e.d||"error";"ok"===t?this.invalidAppCheckTokenCount_=0:this.onAppCheckRevoked_(t,n);}));}unlisten(e,t){const n=e._path.toString(),r=e._queryIdentifier;this.log_("Unlisten called for "+n+" "+r),assert(e._queryParams.isDefault()||!e._queryParams.loadsAllData(),"unlisten() called for non-default but complete query");this.removeListen_(n,r)&&this.connected_&&this.sendUnlisten_(n,r,e._queryObject,t);}sendUnlisten_(e,t,n,r){this.log_("Unlisten on "+e+" for "+t);const i={p:e};r&&(i.q=n,i.t=r),this.sendRequest("n",i);}onDisconnectPut(e,t,n){this.initConnection_(),this.connected_?this.sendOnDisconnect_("o",e,t,n):this.onDisconnectRequestQueue_.push({pathString:e,action:"o",data:t,onComplete:n});}onDisconnectMerge(e,t,n){this.initConnection_(),this.connected_?this.sendOnDisconnect_("om",e,t,n):this.onDisconnectRequestQueue_.push({pathString:e,action:"om",data:t,onComplete:n});}onDisconnectCancel(e,t){this.initConnection_(),this.connected_?this.sendOnDisconnect_("oc",e,null,t):this.onDisconnectRequestQueue_.push({pathString:e,action:"oc",data:null,onComplete:t});}sendOnDisconnect_(e,t,n,r){const i={p:t,d:n};this.log_("onDisconnect "+e,i),this.sendRequest(e,i,(e=>{r&&setTimeout((()=>{r(e.s,e.d);}),Math.floor(0));}));}put(e,t,n,r){this.putInternal("p",e,t,n,r);}merge(e,t,n,r){this.putInternal("m",e,t,n,r);}putInternal(e,t,n,r,i){this.initConnection_();const o={p:t,d:n};void 0!==i&&(o.h=i),this.outstandingPuts_.push({action:e,request:o,onComplete:r}),this.outstandingPutCount_++;const s=this.outstandingPuts_.length-1;this.connected_?this.sendPut_(s):this.log_("Buffering put: "+t);}sendPut_(e){const t=this.outstandingPuts_[e].action,n=this.outstandingPuts_[e].request,r=this.outstandingPuts_[e].onComplete;this.outstandingPuts_[e].queued=this.connected_,this.sendRequest(t,n,(n=>{this.log_(t+" response",n),delete this.outstandingPuts_[e],this.outstandingPutCount_--,0===this.outstandingPutCount_&&(this.outstandingPuts_=[]),r&&r(n.s,n.d);}));}reportStats(e){if(this.connected_){const t={c:e};this.log_("reportStats",t),this.sendRequest("s",t,(e=>{if("ok"!==e.s){const t=e.d;this.log_("reportStats","Error sending stats: "+t);}}));}}onDataMessage_(e){if("r"in e){this.log_("from server: "+stringify(e));const t=e.r,n=this.requestCBHash_[t];n&&(delete this.requestCBHash_[t],n(e.b));}else {if("error"in e)throw "A server-side error has occurred: "+e.error;"a"in e&&this.onDataPush_(e.a,e.b);}}onDataPush_(e,t){this.log_("handleServerMessage",e,t),"d"===e?this.onDataUpdate_(t.p,t.d,!1,t.t):"m"===e?this.onDataUpdate_(t.p,t.d,!0,t.t):"c"===e?this.onListenRevoked_(t.p,t.q):"ac"===e?this.onAuthRevoked_(t.s,t.d):"apc"===e?this.onAppCheckRevoked_(t.s,t.d):"sd"===e?this.onSecurityDebugPacket_(t):error("Unrecognized action received from server: "+stringify(e)+"\nAre you using the latest client?");}onReady_(e,t){this.log_("connection ready"),this.connected_=!0,this.lastConnectionEstablishedTime_=(new Date).getTime(),this.handleTimestamp_(e),this.lastSessionId=t,this.firstConnection_&&this.sendConnectStats_(),this.restoreState_(),this.firstConnection_=!1,this.onConnectStatus_(!0);}scheduleConnect_(e){assert(!this.realtime_,"Scheduling a connect when we're already connected/ing?"),this.establishConnectionTimer_&&clearTimeout(this.establishConnectionTimer_),this.establishConnectionTimer_=setTimeout((()=>{this.establishConnectionTimer_=null,this.establishConnection_();}),Math.floor(e));}initConnection_(){!this.realtime_&&this.firstConnection_&&this.scheduleConnect_(0);}onVisible_(e){e&&!this.visible_&&this.reconnectDelay_===this.maxReconnectDelay_&&(this.log_("Window became visible.  Reducing delay."),this.reconnectDelay_=1e3,this.realtime_||this.scheduleConnect_(0)),this.visible_=e;}onOnline_(e){e?(this.log_("Browser went online."),this.reconnectDelay_=1e3,this.realtime_||this.scheduleConnect_(0)):(this.log_("Browser went offline.  Killing connection."),this.realtime_&&this.realtime_.close());}onRealtimeDisconnect_(){if(this.log_("data client disconnected"),this.connected_=!1,this.realtime_=null,this.cancelSentTransactions_(),this.requestCBHash_={},this.shouldReconnect_()){if(this.visible_){if(this.lastConnectionEstablishedTime_){(new Date).getTime()-this.lastConnectionEstablishedTime_>3e4&&(this.reconnectDelay_=1e3),this.lastConnectionEstablishedTime_=null;}}else this.log_("Window isn't visible.  Delaying reconnect."),this.reconnectDelay_=this.maxReconnectDelay_,this.lastConnectionAttemptTime_=(new Date).getTime();const e=(new Date).getTime()-this.lastConnectionAttemptTime_;let t=Math.max(0,this.reconnectDelay_-e);t=Math.random()*t,this.log_("Trying to reconnect in "+t+"ms"),this.scheduleConnect_(t),this.reconnectDelay_=Math.min(this.maxReconnectDelay_,1.3*this.reconnectDelay_);}this.onConnectStatus_(!1);}async establishConnection_(){if(this.shouldReconnect_()){this.log_("Making a connection attempt"),this.lastConnectionAttemptTime_=(new Date).getTime(),this.lastConnectionEstablishedTime_=null;const e=this.onDataMessage_.bind(this),t=this.onReady_.bind(this),n=this.onRealtimeDisconnect_.bind(this),r=this.id+":"+PersistentConnection.nextConnectionId_++,i=this.lastSessionId;let o=!1,s=null;const closeFn=function(){s?s.close():(o=!0,n());},sendRequestFn=function(e){assert(s,"sendRequest call when we're not connected not allowed."),s.sendRequest(e);};this.realtime_={close:closeFn,sendRequest:sendRequestFn};const a=this.forceTokenRefresh_;this.forceTokenRefresh_=!1;try{const[l,h]=await Promise.all([this.authTokenProvider_.getToken(a),this.appCheckTokenProvider_.getToken(a)]);o?log("getToken() completed but was canceled"):(log("getToken() completed. Creating connection."),this.authToken_=l&&l.accessToken,this.appCheckToken_=h&&h.token,s=new Connection(r,this.repoInfo_,this.applicationId_,this.appCheckToken_,this.authToken_,e,t,n,(e=>{warn(e+" ("+this.repoInfo_.toString()+")"),this.interrupt("server_kill");}),i));}catch(e){this.log_("Failed to get token: "+e),o||(this.repoInfo_.nodeAdmin&&warn(e),closeFn());}}}interrupt(e){log("Interrupting connection for reason: "+e),this.interruptReasons_[e]=!0,this.realtime_?this.realtime_.close():(this.establishConnectionTimer_&&(clearTimeout(this.establishConnectionTimer_),this.establishConnectionTimer_=null),this.connected_&&this.onRealtimeDisconnect_());}resume(e){log("Resuming connection for reason: "+e),delete this.interruptReasons_[e],isEmpty(this.interruptReasons_)&&(this.reconnectDelay_=1e3,this.realtime_||this.scheduleConnect_(0));}handleTimestamp_(e){const t=e-(new Date).getTime();this.onServerInfoUpdate_({serverTimeOffset:t});}cancelSentTransactions_(){for(let e=0;e<this.outstandingPuts_.length;e++){const t=this.outstandingPuts_[e];t&&"h"in t.request&&t.queued&&(t.onComplete&&t.onComplete("disconnect"),delete this.outstandingPuts_[e],this.outstandingPutCount_--);}0===this.outstandingPutCount_&&(this.outstandingPuts_=[]);}onListenRevoked_(e,t){let n;n=t?t.map((e=>ObjectToUniqueKey(e))).join("$"):"default";const r=this.removeListen_(e,n);r&&r.onComplete&&r.onComplete("permission_denied");}removeListen_(e,t){const n=new Path(e).toString();let r;if(this.listens.has(n)){const e=this.listens.get(n);r=e.get(t),e.delete(t),0===e.size&&this.listens.delete(n);}else r=void 0;return r}onAuthRevoked_(e,t){log("Auth token revoked: "+e+"/"+t),this.authToken_=null,this.forceTokenRefresh_=!0,this.realtime_.close(),"invalid_token"!==e&&"permission_denied"!==e||(this.invalidAuthTokenCount_++,this.invalidAuthTokenCount_>=3&&(this.reconnectDelay_=3e4,this.authTokenProvider_.notifyForInvalidToken()));}onAppCheckRevoked_(e,t){log("App check token revoked: "+e+"/"+t),this.appCheckToken_=null,this.forceTokenRefresh_=!0,"invalid_token"!==e&&"permission_denied"!==e||(this.invalidAppCheckTokenCount_++,this.invalidAppCheckTokenCount_>=3&&this.appCheckTokenProvider_.notifyForInvalidToken());}onSecurityDebugPacket_(e){this.securityDebugCallback_?this.securityDebugCallback_(e):"msg"in e&&console.log("FIREBASE: "+e.msg.replace("\n","\nFIREBASE: "));}restoreState_(){this.tryAuth(),this.tryAppCheck();for(const e of this.listens.values())for(const t of e.values())this.sendListen_(t);for(let e=0;e<this.outstandingPuts_.length;e++)this.outstandingPuts_[e]&&this.sendPut_(e);for(;this.onDisconnectRequestQueue_.length;){const e=this.onDisconnectRequestQueue_.shift();this.sendOnDisconnect_(e.action,e.pathString,e.data,e.onComplete);}for(let e=0;e<this.outstandingGets_.length;e++)this.outstandingGets_[e]&&this.sendGet_(e);}sendConnectStats_(){const e={};e["sdk.js."+u.replace(/\./g,"-")]=1,isMobileCordova()?e["framework.cordova"]=1:function isReactNative(){return "object"==typeof navigator&&"ReactNative"===navigator.product}()&&(e["framework.reactnative"]=1),this.reportStats(e);}shouldReconnect_(){const e=OnlineMonitor.getInstance().currentlyOnline();return isEmpty(this.interruptReasons_)&&e}}PersistentConnection.nextPersistentConnectionId_=0,PersistentConnection.nextConnectionId_=0;class NamedNode{constructor(e,t){this.name=e,this.node=t;}static Wrap(e,t){return new NamedNode(e,t)}}class Index{getCompare(){return this.compare.bind(this)}indexedValueChanged(e,t){const n=new NamedNode(v,e),r=new NamedNode(v,t);return 0!==this.compare(n,r)}minPost(){return NamedNode.MIN}}let I;class KeyIndex extends Index{static get __EMPTY_NODE(){return I}static set __EMPTY_NODE(e){I=e;}compare(e,t){return nameCompare(e.name,t.name)}isDefinedOn(e){throw assertionError("KeyIndex.isDefinedOn not expected to be called.")}indexedValueChanged(e,t){return !1}minPost(){return NamedNode.MIN}maxPost(){return new NamedNode(C,I)}makePost(e,t){return assert("string"==typeof e,"KeyIndex indexValue must always be a string."),new NamedNode(e,I)}toString(){return ".key"}}const b=new KeyIndex;class SortedMapIterator{constructor(e,t,n,r,i=null){this.isReverse_=r,this.resultGenerator_=i,this.nodeStack_=[];let o=1;for(;!e.isEmpty();)if(e=e,o=t?n(e.key,t):1,r&&(o*=-1),o<0)e=this.isReverse_?e.left:e.right;else {if(0===o){this.nodeStack_.push(e);break}this.nodeStack_.push(e),e=this.isReverse_?e.right:e.left;}}getNext(){if(0===this.nodeStack_.length)return null;let e,t=this.nodeStack_.pop();if(e=this.resultGenerator_?this.resultGenerator_(t.key,t.value):{key:t.key,value:t.value},this.isReverse_)for(t=t.left;!t.isEmpty();)this.nodeStack_.push(t),t=t.right;else for(t=t.right;!t.isEmpty();)this.nodeStack_.push(t),t=t.left;return e}hasNext(){return this.nodeStack_.length>0}peek(){if(0===this.nodeStack_.length)return null;const e=this.nodeStack_[this.nodeStack_.length-1];return this.resultGenerator_?this.resultGenerator_(e.key,e.value):{key:e.key,value:e.value}}}class LLRBNode{constructor(e,t,n,r,i){this.key=e,this.value=t,this.color=null!=n?n:LLRBNode.RED,this.left=null!=r?r:SortedMap.EMPTY_NODE,this.right=null!=i?i:SortedMap.EMPTY_NODE;}copy(e,t,n,r,i){return new LLRBNode(null!=e?e:this.key,null!=t?t:this.value,null!=n?n:this.color,null!=r?r:this.left,null!=i?i:this.right)}count(){return this.left.count()+1+this.right.count()}isEmpty(){return !1}inorderTraversal(e){return this.left.inorderTraversal(e)||!!e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min_(){return this.left.isEmpty()?this:this.left.min_()}minKey(){return this.min_().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,t,n){let r=this;const i=n(e,r.key);return r=i<0?r.copy(null,null,null,r.left.insert(e,t,n),null):0===i?r.copy(null,t,null,null,null):r.copy(null,null,null,null,r.right.insert(e,t,n)),r.fixUp_()}removeMin_(){if(this.left.isEmpty())return SortedMap.EMPTY_NODE;let e=this;return e.left.isRed_()||e.left.left.isRed_()||(e=e.moveRedLeft_()),e=e.copy(null,null,null,e.left.removeMin_(),null),e.fixUp_()}remove(e,t){let n,r;if(n=this,t(e,n.key)<0)n.left.isEmpty()||n.left.isRed_()||n.left.left.isRed_()||(n=n.moveRedLeft_()),n=n.copy(null,null,null,n.left.remove(e,t),null);else {if(n.left.isRed_()&&(n=n.rotateRight_()),n.right.isEmpty()||n.right.isRed_()||n.right.left.isRed_()||(n=n.moveRedRight_()),0===t(e,n.key)){if(n.right.isEmpty())return SortedMap.EMPTY_NODE;r=n.right.min_(),n=n.copy(r.key,r.value,null,null,n.right.removeMin_());}n=n.copy(null,null,null,null,n.right.remove(e,t));}return n.fixUp_()}isRed_(){return this.color}fixUp_(){let e=this;return e.right.isRed_()&&!e.left.isRed_()&&(e=e.rotateLeft_()),e.left.isRed_()&&e.left.left.isRed_()&&(e=e.rotateRight_()),e.left.isRed_()&&e.right.isRed_()&&(e=e.colorFlip_()),e}moveRedLeft_(){let e=this.colorFlip_();return e.right.left.isRed_()&&(e=e.copy(null,null,null,null,e.right.rotateRight_()),e=e.rotateLeft_(),e=e.colorFlip_()),e}moveRedRight_(){let e=this.colorFlip_();return e.left.left.isRed_()&&(e=e.rotateRight_(),e=e.colorFlip_()),e}rotateLeft_(){const e=this.copy(null,null,LLRBNode.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight_(){const e=this.copy(null,null,LLRBNode.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip_(){const e=this.left.copy(null,null,!this.left.color,null,null),t=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,t)}checkMaxDepth_(){const e=this.check_();return Math.pow(2,e)<=this.count()+1}check_(){if(this.isRed_()&&this.left.isRed_())throw new Error("Red node has red child("+this.key+","+this.value+")");if(this.right.isRed_())throw new Error("Right child of ("+this.key+","+this.value+") is red");const e=this.left.check_();if(e!==this.right.check_())throw new Error("Black depths differ");return e+(this.isRed_()?0:1)}}LLRBNode.RED=!0,LLRBNode.BLACK=!1;class SortedMap{constructor(e,t=SortedMap.EMPTY_NODE){this.comparator_=e,this.root_=t;}insert(e,t){return new SortedMap(this.comparator_,this.root_.insert(e,t,this.comparator_).copy(null,null,LLRBNode.BLACK,null,null))}remove(e){return new SortedMap(this.comparator_,this.root_.remove(e,this.comparator_).copy(null,null,LLRBNode.BLACK,null,null))}get(e){let t,n=this.root_;for(;!n.isEmpty();){if(t=this.comparator_(e,n.key),0===t)return n.value;t<0?n=n.left:t>0&&(n=n.right);}return null}getPredecessorKey(e){let t,n=this.root_,r=null;for(;!n.isEmpty();){if(t=this.comparator_(e,n.key),0===t){if(n.left.isEmpty())return r?r.key:null;for(n=n.left;!n.right.isEmpty();)n=n.right;return n.key}t<0?n=n.left:t>0&&(r=n,n=n.right);}throw new Error("Attempted to find predecessor key for a nonexistent key.  What gives?")}isEmpty(){return this.root_.isEmpty()}count(){return this.root_.count()}minKey(){return this.root_.minKey()}maxKey(){return this.root_.maxKey()}inorderTraversal(e){return this.root_.inorderTraversal(e)}reverseTraversal(e){return this.root_.reverseTraversal(e)}getIterator(e){return new SortedMapIterator(this.root_,null,this.comparator_,!1,e)}getIteratorFrom(e,t){return new SortedMapIterator(this.root_,e,this.comparator_,!1,t)}getReverseIteratorFrom(e,t){return new SortedMapIterator(this.root_,e,this.comparator_,!0,t)}getReverseIterator(e){return new SortedMapIterator(this.root_,null,this.comparator_,!0,e)}}function NAME_ONLY_COMPARATOR(e,t){return nameCompare(e.name,t.name)}function NAME_COMPARATOR(e,t){return nameCompare(e,t)}let N;SortedMap.EMPTY_NODE=new class LLRBEmptyNode{copy(e,t,n,r,i){return this}insert(e,t,n){return new LLRBNode(e,t,null)}remove(e,t){return this}count(){return 0}isEmpty(){return !0}inorderTraversal(e){return !1}reverseTraversal(e){return !1}minKey(){return null}maxKey(){return null}check_(){return 0}isRed_(){return !1}};const priorityHashText=function(e){return "number"==typeof e?"number:"+doubleToIEEE754String(e):"string:"+e},validatePriorityNode=function(e){if(e.isLeafNode()){const t=e.val();assert("string"==typeof t||"number"==typeof t||"object"==typeof t&&contains(t,".sv"),"Priority must be a string or number.");}else assert(e===N||e.isEmpty(),"priority of unexpected type.");assert(e===N||e.getPriority().isEmpty(),"Priority nodes can't have a priority of their own.");};let R,k,A;class LeafNode{constructor(e,t=LeafNode.__childrenNodeConstructor.EMPTY_NODE){this.value_=e,this.priorityNode_=t,this.lazyHash_=null,assert(void 0!==this.value_&&null!==this.value_,"LeafNode shouldn't be created with null/undefined value."),validatePriorityNode(this.priorityNode_);}static set __childrenNodeConstructor(e){R=e;}static get __childrenNodeConstructor(){return R}isLeafNode(){return !0}getPriority(){return this.priorityNode_}updatePriority(e){return new LeafNode(this.value_,e)}getImmediateChild(e){return ".priority"===e?this.priorityNode_:LeafNode.__childrenNodeConstructor.EMPTY_NODE}getChild(e){return pathIsEmpty(e)?this:".priority"===pathGetFront(e)?this.priorityNode_:LeafNode.__childrenNodeConstructor.EMPTY_NODE}hasChild(){return !1}getPredecessorChildName(e,t){return null}updateImmediateChild(e,t){return ".priority"===e?this.updatePriority(t):t.isEmpty()&&".priority"!==e?this:LeafNode.__childrenNodeConstructor.EMPTY_NODE.updateImmediateChild(e,t).updatePriority(this.priorityNode_)}updateChild(e,t){const n=pathGetFront(e);return null===n?t:t.isEmpty()&&".priority"!==n?this:(assert(".priority"!==n||1===pathGetLength(e),".priority must be the last token in a path"),this.updateImmediateChild(n,LeafNode.__childrenNodeConstructor.EMPTY_NODE.updateChild(pathPopFront(e),t)))}isEmpty(){return !1}numChildren(){return 0}forEachChild(e,t){return !1}val(e){return e&&!this.getPriority().isEmpty()?{".value":this.getValue(),".priority":this.getPriority().val()}:this.getValue()}hash(){if(null===this.lazyHash_){let e="";this.priorityNode_.isEmpty()||(e+="priority:"+priorityHashText(this.priorityNode_.val())+":");const t=typeof this.value_;e+=t+":",e+="number"===t?doubleToIEEE754String(this.value_):this.value_,this.lazyHash_=sha1(e);}return this.lazyHash_}getValue(){return this.value_}compareTo(e){return e===LeafNode.__childrenNodeConstructor.EMPTY_NODE?1:e instanceof LeafNode.__childrenNodeConstructor?-1:(assert(e.isLeafNode(),"Unknown node type"),this.compareToLeafNode_(e))}compareToLeafNode_(e){const t=typeof e.value_,n=typeof this.value_,r=LeafNode.VALUE_TYPE_ORDER.indexOf(t),i=LeafNode.VALUE_TYPE_ORDER.indexOf(n);return assert(r>=0,"Unknown leaf type: "+t),assert(i>=0,"Unknown leaf type: "+n),r===i?"object"===n?0:this.value_<e.value_?-1:this.value_===e.value_?0:1:i-r}withIndex(){return this}isIndexed(){return !0}equals(e){if(e===this)return !0;if(e.isLeafNode()){const t=e;return this.value_===t.value_&&this.priorityNode_.equals(t.priorityNode_)}return !1}}LeafNode.VALUE_TYPE_ORDER=["object","boolean","number","string"];const x=new class PriorityIndex extends Index{compare(e,t){const n=e.node.getPriority(),r=t.node.getPriority(),i=n.compareTo(r);return 0===i?nameCompare(e.name,t.name):i}isDefinedOn(e){return !e.getPriority().isEmpty()}indexedValueChanged(e,t){return !e.getPriority().equals(t.getPriority())}minPost(){return NamedNode.MIN}maxPost(){return new NamedNode(C,new LeafNode("[PRIORITY-POST]",A))}makePost(e,t){const n=k(e);return new NamedNode(t,new LeafNode("[PRIORITY-POST]",n))}toString(){return ".priority"}},F=Math.log(2);class Base12Num{constructor(e){var t;this.count=(t=e+1,parseInt(Math.log(t)/F,10)),this.current_=this.count-1;const n=(r=this.count,parseInt(Array(r+1).join("1"),2));var r;this.bits_=e+1&n;}nextBitIsOne(){const e=!(this.bits_&1<<this.current_);return this.current_--,e}}const buildChildSet=function(e,t,n,r){e.sort(t);const buildBalancedTree=function(t,r){const i=r-t;let o,s;if(0===i)return null;if(1===i)return o=e[t],s=n?n(o):o,new LLRBNode(s,o.node,LLRBNode.BLACK,null,null);{const a=parseInt(i/2,10)+t,l=buildBalancedTree(t,a),h=buildBalancedTree(a+1,r);return o=e[a],s=n?n(o):o,new LLRBNode(s,o.node,LLRBNode.BLACK,l,h)}},i=function(t){let r=null,i=null,o=e.length;const buildPennant=function(t,r){const i=o-t,s=o;o-=t;const a=buildBalancedTree(i+1,s),l=e[i],h=n?n(l):l;attachPennant(new LLRBNode(h,l.node,r,null,a));},attachPennant=function(e){r?(r.left=e,r=e):(i=e,r=e);};for(let e=0;e<t.count;++e){const n=t.nextBitIsOne(),r=Math.pow(2,t.count-(e+1));n?buildPennant(r,LLRBNode.BLACK):(buildPennant(r,LLRBNode.BLACK),buildPennant(r,LLRBNode.RED));}return i}(new Base12Num(e.length));return new SortedMap(r||t,i)};let O;const D={};class IndexMap{constructor(e,t){this.indexes_=e,this.indexSet_=t;}static get Default(){return assert(D&&x,"ChildrenNode.ts has not been loaded"),O=O||new IndexMap({".priority":D},{".priority":x}),O}get(e){const t=safeGet(this.indexes_,e);if(!t)throw new Error("No index defined for "+e);return t instanceof SortedMap?t:null}hasIndex(e){return contains(this.indexSet_,e.toString())}addIndex(e,t){assert(e!==b,"KeyIndex always exists and isn't meant to be added to the IndexMap.");const n=[];let r=!1;const i=t.getIterator(NamedNode.Wrap);let o,s=i.getNext();for(;s;)r=r||e.isDefinedOn(s.node),n.push(s),s=i.getNext();o=r?buildChildSet(n,e.getCompare()):D;const a=e.toString(),l=Object.assign({},this.indexSet_);l[a]=e;const h=Object.assign({},this.indexes_);return h[a]=o,new IndexMap(h,l)}addToIndexes(e,t){const n=map(this.indexes_,((n,r)=>{const i=safeGet(this.indexSet_,r);if(assert(i,"Missing index implementation for "+r),n===D){if(i.isDefinedOn(e.node)){const n=[],r=t.getIterator(NamedNode.Wrap);let o=r.getNext();for(;o;)o.name!==e.name&&n.push(o),o=r.getNext();return n.push(e),buildChildSet(n,i.getCompare())}return D}{const r=t.get(e.name);let i=n;return r&&(i=i.remove(new NamedNode(e.name,r))),i.insert(e,e.node)}}));return new IndexMap(n,this.indexSet_)}removeFromIndexes(e,t){const n=map(this.indexes_,(n=>{if(n===D)return n;{const r=t.get(e.name);return r?n.remove(new NamedNode(e.name,r)):n}}));return new IndexMap(n,this.indexSet_)}}let L;class ChildrenNode{constructor(e,t,n){this.children_=e,this.priorityNode_=t,this.indexMap_=n,this.lazyHash_=null,this.priorityNode_&&validatePriorityNode(this.priorityNode_),this.children_.isEmpty()&&assert(!this.priorityNode_||this.priorityNode_.isEmpty(),"An empty node cannot have a priority");}static get EMPTY_NODE(){return L||(L=new ChildrenNode(new SortedMap(NAME_COMPARATOR),null,IndexMap.Default))}isLeafNode(){return !1}getPriority(){return this.priorityNode_||L}updatePriority(e){return this.children_.isEmpty()?this:new ChildrenNode(this.children_,e,this.indexMap_)}getImmediateChild(e){if(".priority"===e)return this.getPriority();{const t=this.children_.get(e);return null===t?L:t}}getChild(e){const t=pathGetFront(e);return null===t?this:this.getImmediateChild(t).getChild(pathPopFront(e))}hasChild(e){return null!==this.children_.get(e)}updateImmediateChild(e,t){if(assert(t,"We should always be passing snapshot nodes"),".priority"===e)return this.updatePriority(t);{const n=new NamedNode(e,t);let r,i;t.isEmpty()?(r=this.children_.remove(e),i=this.indexMap_.removeFromIndexes(n,this.children_)):(r=this.children_.insert(e,t),i=this.indexMap_.addToIndexes(n,this.children_));const o=r.isEmpty()?L:this.priorityNode_;return new ChildrenNode(r,o,i)}}updateChild(e,t){const n=pathGetFront(e);if(null===n)return t;{assert(".priority"!==pathGetFront(e)||1===pathGetLength(e),".priority must be the last token in a path");const r=this.getImmediateChild(n).updateChild(pathPopFront(e),t);return this.updateImmediateChild(n,r)}}isEmpty(){return this.children_.isEmpty()}numChildren(){return this.children_.count()}val(e){if(this.isEmpty())return null;const t={};let n=0,r=0,i=!0;if(this.forEachChild(x,((o,s)=>{t[o]=s.val(e),n++,i&&ChildrenNode.INTEGER_REGEXP_.test(o)?r=Math.max(r,Number(o)):i=!1;})),!e&&i&&r<2*n){const e=[];for(const n in t)e[n]=t[n];return e}return e&&!this.getPriority().isEmpty()&&(t[".priority"]=this.getPriority().val()),t}hash(){if(null===this.lazyHash_){let e="";this.getPriority().isEmpty()||(e+="priority:"+priorityHashText(this.getPriority().val())+":"),this.forEachChild(x,((t,n)=>{const r=n.hash();""!==r&&(e+=":"+t+":"+r);})),this.lazyHash_=""===e?"":sha1(e);}return this.lazyHash_}getPredecessorChildName(e,t,n){const r=this.resolveIndex_(n);if(r){const n=r.getPredecessorKey(new NamedNode(e,t));return n?n.name:null}return this.children_.getPredecessorKey(e)}getFirstChildName(e){const t=this.resolveIndex_(e);if(t){const e=t.minKey();return e&&e.name}return this.children_.minKey()}getFirstChild(e){const t=this.getFirstChildName(e);return t?new NamedNode(t,this.children_.get(t)):null}getLastChildName(e){const t=this.resolveIndex_(e);if(t){const e=t.maxKey();return e&&e.name}return this.children_.maxKey()}getLastChild(e){const t=this.getLastChildName(e);return t?new NamedNode(t,this.children_.get(t)):null}forEachChild(e,t){const n=this.resolveIndex_(e);return n?n.inorderTraversal((e=>t(e.name,e.node))):this.children_.inorderTraversal(t)}getIterator(e){return this.getIteratorFrom(e.minPost(),e)}getIteratorFrom(e,t){const n=this.resolveIndex_(t);if(n)return n.getIteratorFrom(e,(e=>e));{const n=this.children_.getIteratorFrom(e.name,NamedNode.Wrap);let r=n.peek();for(;null!=r&&t.compare(r,e)<0;)n.getNext(),r=n.peek();return n}}getReverseIterator(e){return this.getReverseIteratorFrom(e.maxPost(),e)}getReverseIteratorFrom(e,t){const n=this.resolveIndex_(t);if(n)return n.getReverseIteratorFrom(e,(e=>e));{const n=this.children_.getReverseIteratorFrom(e.name,NamedNode.Wrap);let r=n.peek();for(;null!=r&&t.compare(r,e)>0;)n.getNext(),r=n.peek();return n}}compareTo(e){return this.isEmpty()?e.isEmpty()?0:-1:e.isLeafNode()||e.isEmpty()?1:e===M?-1:0}withIndex(e){if(e===b||this.indexMap_.hasIndex(e))return this;{const t=this.indexMap_.addIndex(e,this.children_);return new ChildrenNode(this.children_,this.priorityNode_,t)}}isIndexed(e){return e===b||this.indexMap_.hasIndex(e)}equals(e){if(e===this)return !0;if(e.isLeafNode())return !1;{const t=e;if(this.getPriority().equals(t.getPriority())){if(this.children_.count()===t.children_.count()){const e=this.getIterator(x),n=t.getIterator(x);let r=e.getNext(),i=n.getNext();for(;r&&i;){if(r.name!==i.name||!r.node.equals(i.node))return !1;r=e.getNext(),i=n.getNext();}return null===r&&null===i}return !1}return !1}}resolveIndex_(e){return e===b?null:this.indexMap_.get(e.toString())}}ChildrenNode.INTEGER_REGEXP_=/^(0|[1-9]\d*)$/;const M=new class MaxNode extends ChildrenNode{constructor(){super(new SortedMap(NAME_COMPARATOR),ChildrenNode.EMPTY_NODE,IndexMap.Default);}compareTo(e){return e===this?0:1}equals(e){return e===this}getPriority(){return this}getImmediateChild(e){return ChildrenNode.EMPTY_NODE}isEmpty(){return !1}};Object.defineProperties(NamedNode,{MIN:{value:new NamedNode(v,ChildrenNode.EMPTY_NODE)},MAX:{value:new NamedNode(C,M)}}),KeyIndex.__EMPTY_NODE=ChildrenNode.EMPTY_NODE,LeafNode.__childrenNodeConstructor=ChildrenNode,function setMaxNode$1(e){N=e;}(M),function setMaxNode(e){A=e;}(M);function nodeFromJSON(e,t=null){if(null===e)return ChildrenNode.EMPTY_NODE;if("object"==typeof e&&".priority"in e&&(t=e[".priority"]),assert(null===t||"string"==typeof t||"number"==typeof t||"object"==typeof t&&".sv"in t,"Invalid priority type found: "+typeof t),"object"==typeof e&&".value"in e&&null!==e[".value"]&&(e=e[".value"]),"object"!=typeof e||".sv"in e){return new LeafNode(e,nodeFromJSON(t))}if(e instanceof Array){let n=ChildrenNode.EMPTY_NODE;return each(e,((t,r)=>{if(contains(e,t)&&"."!==t.substring(0,1)){const e=nodeFromJSON(r);!e.isLeafNode()&&e.isEmpty()||(n=n.updateImmediateChild(t,e));}})),n.updatePriority(nodeFromJSON(t))}{const n=[];let r=!1;if(each(e,((e,t)=>{if("."!==e.substring(0,1)){const i=nodeFromJSON(t);i.isEmpty()||(r=r||!i.getPriority().isEmpty(),n.push(new NamedNode(e,i)));}})),0===n.length)return ChildrenNode.EMPTY_NODE;const i=buildChildSet(n,NAME_ONLY_COMPARATOR,(e=>e.name),NAME_COMPARATOR);if(r){const e=buildChildSet(n,x.getCompare());return new ChildrenNode(i,nodeFromJSON(t),new IndexMap({".priority":e},{".priority":x}))}return new ChildrenNode(i,nodeFromJSON(t),IndexMap.Default)}}!function setNodeFromJSON(e){k=e;}(nodeFromJSON);class PathIndex extends Index{constructor(e){super(),this.indexPath_=e,assert(!pathIsEmpty(e)&&".priority"!==pathGetFront(e),"Can't create PathIndex with empty path or .priority key");}extractChild(e){return e.getChild(this.indexPath_)}isDefinedOn(e){return !e.getChild(this.indexPath_).isEmpty()}compare(e,t){const n=this.extractChild(e.node),r=this.extractChild(t.node),i=n.compareTo(r);return 0===i?nameCompare(e.name,t.name):i}makePost(e,t){const n=nodeFromJSON(e),r=ChildrenNode.EMPTY_NODE.updateChild(this.indexPath_,n);return new NamedNode(t,r)}maxPost(){const e=ChildrenNode.EMPTY_NODE.updateChild(this.indexPath_,M);return new NamedNode(C,e)}toString(){return pathSlice(this.indexPath_,0).join("/")}}const W$2=new class ValueIndex extends Index{compare(e,t){const n=e.node.compareTo(t.node);return 0===n?nameCompare(e.name,t.name):n}isDefinedOn(e){return !0}indexedValueChanged(e,t){return !e.equals(t)}minPost(){return NamedNode.MIN}maxPost(){return NamedNode.MAX}makePost(e,t){const n=nodeFromJSON(e);return new NamedNode(t,n)}toString(){return ".value"}};function changeValue(e){return {type:"value",snapshotNode:e}}function changeChildAdded(e,t){return {type:"child_added",snapshotNode:t,childName:e}}function changeChildRemoved(e,t){return {type:"child_removed",snapshotNode:t,childName:e}}function changeChildChanged(e,t,n){return {type:"child_changed",snapshotNode:t,childName:e,oldSnap:n}}class IndexedFilter{constructor(e){this.index_=e;}updateChild(e,t,n,r,i,o){assert(e.isIndexed(this.index_),"A node must be indexed if only a child is updated");const s=e.getImmediateChild(t);return s.getChild(r).equals(n.getChild(r))&&s.isEmpty()===n.isEmpty()?e:(null!=o&&(n.isEmpty()?e.hasChild(t)?o.trackChildChange(changeChildRemoved(t,s)):assert(e.isLeafNode(),"A child remove without an old child only makes sense on a leaf node"):s.isEmpty()?o.trackChildChange(changeChildAdded(t,n)):o.trackChildChange(changeChildChanged(t,n,s))),e.isLeafNode()&&n.isEmpty()?e:e.updateImmediateChild(t,n).withIndex(this.index_))}updateFullNode(e,t,n){return null!=n&&(e.isLeafNode()||e.forEachChild(x,((e,r)=>{t.hasChild(e)||n.trackChildChange(changeChildRemoved(e,r));})),t.isLeafNode()||t.forEachChild(x,((t,r)=>{if(e.hasChild(t)){const i=e.getImmediateChild(t);i.equals(r)||n.trackChildChange(changeChildChanged(t,r,i));}else n.trackChildChange(changeChildAdded(t,r));}))),t.withIndex(this.index_)}updatePriority(e,t){return e.isEmpty()?ChildrenNode.EMPTY_NODE:e.updatePriority(t)}filtersNodes(){return !1}getIndexedFilter(){return this}getIndex(){return this.index_}}class RangedFilter{constructor(e){this.indexedFilter_=new IndexedFilter(e.getIndex()),this.index_=e.getIndex(),this.startPost_=RangedFilter.getStartPost_(e),this.endPost_=RangedFilter.getEndPost_(e),this.startIsInclusive_=!e.startAfterSet_,this.endIsInclusive_=!e.endBeforeSet_;}getStartPost(){return this.startPost_}getEndPost(){return this.endPost_}matches(e){const t=this.startIsInclusive_?this.index_.compare(this.getStartPost(),e)<=0:this.index_.compare(this.getStartPost(),e)<0,n=this.endIsInclusive_?this.index_.compare(e,this.getEndPost())<=0:this.index_.compare(e,this.getEndPost())<0;return t&&n}updateChild(e,t,n,r,i,o){return this.matches(new NamedNode(t,n))||(n=ChildrenNode.EMPTY_NODE),this.indexedFilter_.updateChild(e,t,n,r,i,o)}updateFullNode(e,t,n){t.isLeafNode()&&(t=ChildrenNode.EMPTY_NODE);let r=t.withIndex(this.index_);r=r.updatePriority(ChildrenNode.EMPTY_NODE);const i=this;return t.forEachChild(x,((e,t)=>{i.matches(new NamedNode(e,t))||(r=r.updateImmediateChild(e,ChildrenNode.EMPTY_NODE));})),this.indexedFilter_.updateFullNode(e,r,n)}updatePriority(e,t){return e}filtersNodes(){return !0}getIndexedFilter(){return this.indexedFilter_}getIndex(){return this.index_}static getStartPost_(e){if(e.hasStart()){const t=e.getIndexStartName();return e.getIndex().makePost(e.getIndexStartValue(),t)}return e.getIndex().minPost()}static getEndPost_(e){if(e.hasEnd()){const t=e.getIndexEndName();return e.getIndex().makePost(e.getIndexEndValue(),t)}return e.getIndex().maxPost()}}class LimitedFilter{constructor(e){this.withinDirectionalStart=e=>this.reverse_?this.withinEndPost(e):this.withinStartPost(e),this.withinDirectionalEnd=e=>this.reverse_?this.withinStartPost(e):this.withinEndPost(e),this.withinStartPost=e=>{const t=this.index_.compare(this.rangedFilter_.getStartPost(),e);return this.startIsInclusive_?t<=0:t<0},this.withinEndPost=e=>{const t=this.index_.compare(e,this.rangedFilter_.getEndPost());return this.endIsInclusive_?t<=0:t<0},this.rangedFilter_=new RangedFilter(e),this.index_=e.getIndex(),this.limit_=e.getLimit(),this.reverse_=!e.isViewFromLeft(),this.startIsInclusive_=!e.startAfterSet_,this.endIsInclusive_=!e.endBeforeSet_;}updateChild(e,t,n,r,i,o){return this.rangedFilter_.matches(new NamedNode(t,n))||(n=ChildrenNode.EMPTY_NODE),e.getImmediateChild(t).equals(n)?e:e.numChildren()<this.limit_?this.rangedFilter_.getIndexedFilter().updateChild(e,t,n,r,i,o):this.fullLimitUpdateChild_(e,t,n,i,o)}updateFullNode(e,t,n){let r;if(t.isLeafNode()||t.isEmpty())r=ChildrenNode.EMPTY_NODE.withIndex(this.index_);else if(2*this.limit_<t.numChildren()&&t.isIndexed(this.index_)){let e;r=ChildrenNode.EMPTY_NODE.withIndex(this.index_),e=this.reverse_?t.getReverseIteratorFrom(this.rangedFilter_.getEndPost(),this.index_):t.getIteratorFrom(this.rangedFilter_.getStartPost(),this.index_);let n=0;for(;e.hasNext()&&n<this.limit_;){const t=e.getNext();if(this.withinDirectionalStart(t)){if(!this.withinDirectionalEnd(t))break;r=r.updateImmediateChild(t.name,t.node),n++;}}}else {let e;r=t.withIndex(this.index_),r=r.updatePriority(ChildrenNode.EMPTY_NODE),e=this.reverse_?r.getReverseIterator(this.index_):r.getIterator(this.index_);let n=0;for(;e.hasNext();){const t=e.getNext();n<this.limit_&&this.withinDirectionalStart(t)&&this.withinDirectionalEnd(t)?n++:r=r.updateImmediateChild(t.name,ChildrenNode.EMPTY_NODE);}}return this.rangedFilter_.getIndexedFilter().updateFullNode(e,r,n)}updatePriority(e,t){return e}filtersNodes(){return !0}getIndexedFilter(){return this.rangedFilter_.getIndexedFilter()}getIndex(){return this.index_}fullLimitUpdateChild_(e,t,n,r,i){let o;if(this.reverse_){const e=this.index_.getCompare();o=(t,n)=>e(n,t);}else o=this.index_.getCompare();const s=e;assert(s.numChildren()===this.limit_,"");const a=new NamedNode(t,n),l=this.reverse_?s.getFirstChild(this.index_):s.getLastChild(this.index_),h=this.rangedFilter_.matches(a);if(s.hasChild(t)){const e=s.getImmediateChild(t);let c=r.getChildAfterChild(this.index_,l,this.reverse_);for(;null!=c&&(c.name===t||s.hasChild(c.name));)c=r.getChildAfterChild(this.index_,c,this.reverse_);const d=null==c?1:o(c,a);if(h&&!n.isEmpty()&&d>=0)return null!=i&&i.trackChildChange(changeChildChanged(t,n,e)),s.updateImmediateChild(t,n);{null!=i&&i.trackChildChange(changeChildRemoved(t,e));const n=s.updateImmediateChild(t,ChildrenNode.EMPTY_NODE);return null!=c&&this.rangedFilter_.matches(c)?(null!=i&&i.trackChildChange(changeChildAdded(c.name,c.node)),n.updateImmediateChild(c.name,c.node)):n}}return n.isEmpty()?e:h&&o(l,a)>=0?(null!=i&&(i.trackChildChange(changeChildRemoved(l.name,l.node)),i.trackChildChange(changeChildAdded(t,n))),s.updateImmediateChild(t,n).updateImmediateChild(l.name,ChildrenNode.EMPTY_NODE)):e}}class QueryParams{constructor(){this.limitSet_=!1,this.startSet_=!1,this.startNameSet_=!1,this.startAfterSet_=!1,this.endSet_=!1,this.endNameSet_=!1,this.endBeforeSet_=!1,this.limit_=0,this.viewFrom_="",this.indexStartValue_=null,this.indexStartName_="",this.indexEndValue_=null,this.indexEndName_="",this.index_=x;}hasStart(){return this.startSet_}isViewFromLeft(){return ""===this.viewFrom_?this.startSet_:"l"===this.viewFrom_}getIndexStartValue(){return assert(this.startSet_,"Only valid if start has been set"),this.indexStartValue_}getIndexStartName(){return assert(this.startSet_,"Only valid if start has been set"),this.startNameSet_?this.indexStartName_:v}hasEnd(){return this.endSet_}getIndexEndValue(){return assert(this.endSet_,"Only valid if end has been set"),this.indexEndValue_}getIndexEndName(){return assert(this.endSet_,"Only valid if end has been set"),this.endNameSet_?this.indexEndName_:C}hasLimit(){return this.limitSet_}hasAnchoredLimit(){return this.limitSet_&&""!==this.viewFrom_}getLimit(){return assert(this.limitSet_,"Only valid if limit has been set"),this.limit_}getIndex(){return this.index_}loadsAllData(){return !(this.startSet_||this.endSet_||this.limitSet_)}isDefault(){return this.loadsAllData()&&this.index_===x}copy(){const e=new QueryParams;return e.limitSet_=this.limitSet_,e.limit_=this.limit_,e.startSet_=this.startSet_,e.startAfterSet_=this.startAfterSet_,e.indexStartValue_=this.indexStartValue_,e.startNameSet_=this.startNameSet_,e.indexStartName_=this.indexStartName_,e.endSet_=this.endSet_,e.endBeforeSet_=this.endBeforeSet_,e.indexEndValue_=this.indexEndValue_,e.endNameSet_=this.endNameSet_,e.indexEndName_=this.indexEndName_,e.index_=this.index_,e.viewFrom_=this.viewFrom_,e}}function queryParamsToRestQueryStringParameters(e){const t={};if(e.isDefault())return t;let n;if(e.index_===x?n="$priority":e.index_===W$2?n="$value":e.index_===b?n="$key":(assert(e.index_ instanceof PathIndex,"Unrecognized index type!"),n=e.index_.toString()),t.orderBy=stringify(n),e.startSet_){const n=e.startAfterSet_?"startAfter":"startAt";t[n]=stringify(e.indexStartValue_),e.startNameSet_&&(t[n]+=","+stringify(e.indexStartName_));}if(e.endSet_){const n=e.endBeforeSet_?"endBefore":"endAt";t[n]=stringify(e.indexEndValue_),e.endNameSet_&&(t[n]+=","+stringify(e.indexEndName_));}return e.limitSet_&&(e.isViewFromLeft()?t.limitToFirst=e.limit_:t.limitToLast=e.limit_),t}function queryParamsGetQueryObject(e){const t={};if(e.startSet_&&(t.sp=e.indexStartValue_,e.startNameSet_&&(t.sn=e.indexStartName_),t.sin=!e.startAfterSet_),e.endSet_&&(t.ep=e.indexEndValue_,e.endNameSet_&&(t.en=e.indexEndName_),t.ein=!e.endBeforeSet_),e.limitSet_){t.l=e.limit_;let n=e.viewFrom_;""===n&&(n=e.isViewFromLeft()?"l":"r"),t.vf=n;}return e.index_!==x&&(t.i=e.index_.toString()),t}class ReadonlyRestClient extends ServerActions{constructor(e,t,n,r){super(),this.repoInfo_=e,this.onDataUpdate_=t,this.authTokenProvider_=n,this.appCheckTokenProvider_=r,this.log_=logWrapper("p:rest:"),this.listens_={};}reportStats(e){throw new Error("Method not implemented.")}static getListenId_(e,t){return void 0!==t?"tag$"+t:(assert(e._queryParams.isDefault(),"should have a tag if it's not a default query."),e._path.toString())}listen(e,t,n,r){const i=e._path.toString();this.log_("Listen called for "+i+" "+e._queryIdentifier);const o=ReadonlyRestClient.getListenId_(e,n),s={};this.listens_[o]=s;const a=queryParamsToRestQueryStringParameters(e._queryParams);this.restRequest_(i+".json",a,((e,t)=>{let a=t;if(404===e&&(a=null,e=null),null===e&&this.onDataUpdate_(i,a,!1,n),safeGet(this.listens_,o)===s){let t;t=e?401===e?"permission_denied":"rest_error:"+e:"ok",r(t,null);}}));}unlisten(e,t){const n=ReadonlyRestClient.getListenId_(e,t);delete this.listens_[n];}get(e){const t=queryParamsToRestQueryStringParameters(e._queryParams),n=e._path.toString(),r=new Deferred;return this.restRequest_(n+".json",t,((e,t)=>{let i=t;404===e&&(i=null,e=null),null===e?(this.onDataUpdate_(n,i,!1,null),r.resolve(i)):r.reject(new Error(i));})),r.promise}refreshAuthToken(e){}restRequest_(e,t={},n){return t.format="export",Promise.all([this.authTokenProvider_.getToken(!1),this.appCheckTokenProvider_.getToken(!1)]).then((([r,i])=>{r&&r.accessToken&&(t.auth=r.accessToken),i&&i.token&&(t.ac=i.token);const o=(this.repoInfo_.secure?"https://":"http://")+this.repoInfo_.host+e+"?ns="+this.repoInfo_.namespace+function querystring(e){const t=[];for(const[n,r]of Object.entries(e))Array.isArray(r)?r.forEach((e=>{t.push(encodeURIComponent(n)+"="+encodeURIComponent(e));})):t.push(encodeURIComponent(n)+"="+encodeURIComponent(r));return t.length?"&"+t.join("&"):""}(t);this.log_("Sending REST request for "+o);const s=new XMLHttpRequest;s.onreadystatechange=()=>{if(n&&4===s.readyState){this.log_("REST Response for "+o+" received. status:",s.status,"response:",s.responseText);let e=null;if(s.status>=200&&s.status<300){try{e=jsonEval(s.responseText);}catch(e){warn("Failed to parse JSON response for "+o+": "+s.responseText);}n(null,e);}else 401!==s.status&&404!==s.status&&warn("Got unsuccessful REST response for "+o+" Status: "+s.status),n(s.status);n=null;}},s.open("GET",o,!0),s.send();}))}}class SnapshotHolder{constructor(){this.rootNode_=ChildrenNode.EMPTY_NODE;}getNode(e){return this.rootNode_.getChild(e)}updateSnapshot(e,t){this.rootNode_=this.rootNode_.updateChild(e,t);}}function newSparseSnapshotTree(){return {value:null,children:new Map}}function sparseSnapshotTreeRemember(e,t,n){if(pathIsEmpty(t))e.value=n,e.children.clear();else if(null!==e.value)e.value=e.value.updateChild(t,n);else {const r=pathGetFront(t);e.children.has(r)||e.children.set(r,newSparseSnapshotTree());sparseSnapshotTreeRemember(e.children.get(r),t=pathPopFront(t),n);}}function sparseSnapshotTreeForget(e,t){if(pathIsEmpty(t))return e.value=null,e.children.clear(),!0;if(null!==e.value){if(e.value.isLeafNode())return !1;{const n=e.value;return e.value=null,n.forEachChild(x,((t,n)=>{sparseSnapshotTreeRemember(e,new Path(t),n);})),sparseSnapshotTreeForget(e,t)}}if(e.children.size>0){const n=pathGetFront(t);if(t=pathPopFront(t),e.children.has(n)){sparseSnapshotTreeForget(e.children.get(n),t)&&e.children.delete(n);}return 0===e.children.size}return !0}function sparseSnapshotTreeForEachTree(e,t,n){null!==e.value?n(t,e.value):function sparseSnapshotTreeForEachChild(e,t){e.children.forEach(((e,n)=>{t(n,e);}));}(e,((e,r)=>{sparseSnapshotTreeForEachTree(r,new Path(t.toString()+"/"+e),n);}));}class StatsListener{constructor(e){this.collection_=e,this.last_=null;}get(){const e=this.collection_.get(),t=Object.assign({},e);return this.last_&&each(this.last_,((e,n)=>{t[e]=t[e]-n;})),this.last_=e,t}}class StatsReporter{constructor(e,t){this.server_=t,this.statsToReport_={},this.statsListener_=new StatsListener(e);const n=1e4+2e4*Math.random();setTimeoutNonBlocking(this.reportStats_.bind(this),Math.floor(n));}reportStats_(){const e=this.statsListener_.get(),t={};let n=!1;each(e,((e,r)=>{r>0&&contains(this.statsToReport_,e)&&(t[e]=r,n=!0);})),n&&this.server_.reportStats(t),setTimeoutNonBlocking(this.reportStats_.bind(this),Math.floor(2*Math.random()*3e5));}}var q;function newOperationSourceServerTaggedQuery(e){return {fromUser:!1,fromServer:!0,queryId:e,tagged:!0}}!function(e){e[e.OVERWRITE=0]="OVERWRITE",e[e.MERGE=1]="MERGE",e[e.ACK_USER_WRITE=2]="ACK_USER_WRITE",e[e.LISTEN_COMPLETE=3]="LISTEN_COMPLETE";}(q||(q={}));class AckUserWrite{constructor(e,t,n){this.path=e,this.affectedTree=t,this.revert=n,this.type=q.ACK_USER_WRITE,this.source={fromUser:!0,fromServer:!1,queryId:null,tagged:!1};}operationForChild(e){if(pathIsEmpty(this.path)){if(null!=this.affectedTree.value)return assert(this.affectedTree.children.isEmpty(),"affectedTree should not have overlapping affected paths."),this;{const t=this.affectedTree.subtree(new Path(e));return new AckUserWrite(newEmptyPath(),t,this.revert)}}return assert(pathGetFront(this.path)===e,"operationForChild called for unrelated child."),new AckUserWrite(pathPopFront(this.path),this.affectedTree,this.revert)}}class ListenComplete{constructor(e,t){this.source=e,this.path=t,this.type=q.LISTEN_COMPLETE;}operationForChild(e){return pathIsEmpty(this.path)?new ListenComplete(this.source,newEmptyPath()):new ListenComplete(this.source,pathPopFront(this.path))}}class Overwrite{constructor(e,t,n){this.source=e,this.path=t,this.snap=n,this.type=q.OVERWRITE;}operationForChild(e){return pathIsEmpty(this.path)?new Overwrite(this.source,newEmptyPath(),this.snap.getImmediateChild(e)):new Overwrite(this.source,pathPopFront(this.path),this.snap)}}class Merge{constructor(e,t,n){this.source=e,this.path=t,this.children=n,this.type=q.MERGE;}operationForChild(e){if(pathIsEmpty(this.path)){const t=this.children.subtree(new Path(e));return t.isEmpty()?null:t.value?new Overwrite(this.source,newEmptyPath(),t.value):new Merge(this.source,newEmptyPath(),t)}return assert(pathGetFront(this.path)===e,"Can't get a merge for a child not on the path of the operation"),new Merge(this.source,pathPopFront(this.path),this.children)}toString(){return "Operation("+this.path+": "+this.source.toString()+" merge: "+this.children.toString()+")"}}class CacheNode{constructor(e,t,n){this.node_=e,this.fullyInitialized_=t,this.filtered_=n;}isFullyInitialized(){return this.fullyInitialized_}isFiltered(){return this.filtered_}isCompleteForPath(e){if(pathIsEmpty(e))return this.isFullyInitialized()&&!this.filtered_;const t=pathGetFront(e);return this.isCompleteForChild(t)}isCompleteForChild(e){return this.isFullyInitialized()&&!this.filtered_||this.node_.hasChild(e)}getNode(){return this.node_}}class EventGenerator{constructor(e){this.query_=e,this.index_=this.query_._queryParams.getIndex();}}function eventGeneratorGenerateEventsForType(e,t,n,r,i,o){const s=r.filter((e=>e.type===n));s.sort(((t,n)=>function eventGeneratorCompareChanges(e,t,n){if(null==t.childName||null==n.childName)throw assertionError("Should only compare child_ events.");const r=new NamedNode(t.childName,t.snapshotNode),i=new NamedNode(n.childName,n.snapshotNode);return e.index_.compare(r,i)}(e,t,n))),s.forEach((n=>{const r=function eventGeneratorMaterializeSingleChange(e,t,n){return "value"===t.type||"child_removed"===t.type||(t.prevName=n.getPredecessorChildName(t.childName,t.snapshotNode,e.index_)),t}(e,n,o);i.forEach((i=>{i.respondsTo(n.type)&&t.push(i.createEvent(r,e.query_));}));}));}function newViewCache(e,t){return {eventCache:e,serverCache:t}}function viewCacheUpdateEventSnap(e,t,n,r){return newViewCache(new CacheNode(t,n,r),e.serverCache)}function viewCacheUpdateServerSnap(e,t,n,r){return newViewCache(e.eventCache,new CacheNode(t,n,r))}function viewCacheGetCompleteEventSnap(e){return e.eventCache.isFullyInitialized()?e.eventCache.getNode():null}function viewCacheGetCompleteServerSnap(e){return e.serverCache.isFullyInitialized()?e.serverCache.getNode():null}let G;class ImmutableTree{constructor(e,t=(()=>(G||(G=new SortedMap(stringCompare)),G))()){this.value=e,this.children=t;}static fromObject(e){let t=new ImmutableTree(null);return each(e,((e,n)=>{t=t.set(new Path(e),n);})),t}isEmpty(){return null===this.value&&this.children.isEmpty()}findRootMostMatchingPathAndValue(e,t){if(null!=this.value&&t(this.value))return {path:newEmptyPath(),value:this.value};if(pathIsEmpty(e))return null;{const n=pathGetFront(e),r=this.children.get(n);if(null!==r){const i=r.findRootMostMatchingPathAndValue(pathPopFront(e),t);if(null!=i){return {path:pathChild(new Path(n),i.path),value:i.value}}return null}return null}}findRootMostValueAndPath(e){return this.findRootMostMatchingPathAndValue(e,(()=>!0))}subtree(e){if(pathIsEmpty(e))return this;{const t=pathGetFront(e),n=this.children.get(t);return null!==n?n.subtree(pathPopFront(e)):new ImmutableTree(null)}}set(e,t){if(pathIsEmpty(e))return new ImmutableTree(t,this.children);{const n=pathGetFront(e),r=(this.children.get(n)||new ImmutableTree(null)).set(pathPopFront(e),t),i=this.children.insert(n,r);return new ImmutableTree(this.value,i)}}remove(e){if(pathIsEmpty(e))return this.children.isEmpty()?new ImmutableTree(null):new ImmutableTree(null,this.children);{const t=pathGetFront(e),n=this.children.get(t);if(n){const r=n.remove(pathPopFront(e));let i;return i=r.isEmpty()?this.children.remove(t):this.children.insert(t,r),null===this.value&&i.isEmpty()?new ImmutableTree(null):new ImmutableTree(this.value,i)}return this}}get(e){if(pathIsEmpty(e))return this.value;{const t=pathGetFront(e),n=this.children.get(t);return n?n.get(pathPopFront(e)):null}}setTree(e,t){if(pathIsEmpty(e))return t;{const n=pathGetFront(e),r=(this.children.get(n)||new ImmutableTree(null)).setTree(pathPopFront(e),t);let i;return i=r.isEmpty()?this.children.remove(n):this.children.insert(n,r),new ImmutableTree(this.value,i)}}fold(e){return this.fold_(newEmptyPath(),e)}fold_(e,t){const n={};return this.children.inorderTraversal(((r,i)=>{n[r]=i.fold_(pathChild(e,r),t);})),t(e,this.value,n)}findOnPath(e,t){return this.findOnPath_(e,newEmptyPath(),t)}findOnPath_(e,t,n){const r=!!this.value&&n(t,this.value);if(r)return r;if(pathIsEmpty(e))return null;{const r=pathGetFront(e),i=this.children.get(r);return i?i.findOnPath_(pathPopFront(e),pathChild(t,r),n):null}}foreachOnPath(e,t){return this.foreachOnPath_(e,newEmptyPath(),t)}foreachOnPath_(e,t,n){if(pathIsEmpty(e))return this;{this.value&&n(t,this.value);const r=pathGetFront(e),i=this.children.get(r);return i?i.foreachOnPath_(pathPopFront(e),pathChild(t,r),n):new ImmutableTree(null)}}foreach(e){this.foreach_(newEmptyPath(),e);}foreach_(e,t){this.children.inorderTraversal(((n,r)=>{r.foreach_(pathChild(e,n),t);})),this.value&&t(e,this.value);}foreachChild(e){this.children.inorderTraversal(((t,n)=>{n.value&&e(t,n.value);}));}}class CompoundWrite{constructor(e){this.writeTree_=e;}static empty(){return new CompoundWrite(new ImmutableTree(null))}}function compoundWriteAddWrite(e,t,n){if(pathIsEmpty(t))return new CompoundWrite(new ImmutableTree(n));{const r=e.writeTree_.findRootMostValueAndPath(t);if(null!=r){const i=r.path;let o=r.value;const s=newRelativePath(i,t);return o=o.updateChild(s,n),new CompoundWrite(e.writeTree_.set(i,o))}{const r=new ImmutableTree(n),i=e.writeTree_.setTree(t,r);return new CompoundWrite(i)}}}function compoundWriteAddWrites(e,t,n){let r=e;return each(n,((e,n)=>{r=compoundWriteAddWrite(r,pathChild(t,e),n);})),r}function compoundWriteRemoveWrite(e,t){if(pathIsEmpty(t))return CompoundWrite.empty();{const n=e.writeTree_.setTree(t,new ImmutableTree(null));return new CompoundWrite(n)}}function compoundWriteHasCompleteWrite(e,t){return null!=compoundWriteGetCompleteNode(e,t)}function compoundWriteGetCompleteNode(e,t){const n=e.writeTree_.findRootMostValueAndPath(t);return null!=n?e.writeTree_.get(n.path).getChild(newRelativePath(n.path,t)):null}function compoundWriteGetCompleteChildren(e){const t=[],n=e.writeTree_.value;return null!=n?n.isLeafNode()||n.forEachChild(x,((e,n)=>{t.push(new NamedNode(e,n));})):e.writeTree_.children.inorderTraversal(((e,n)=>{null!=n.value&&t.push(new NamedNode(e,n.value));})),t}function compoundWriteChildCompoundWrite(e,t){if(pathIsEmpty(t))return e;{const n=compoundWriteGetCompleteNode(e,t);return new CompoundWrite(null!=n?new ImmutableTree(n):e.writeTree_.subtree(t))}}function compoundWriteIsEmpty(e){return e.writeTree_.isEmpty()}function compoundWriteApply(e,t){return applySubtreeWrite(newEmptyPath(),e.writeTree_,t)}function applySubtreeWrite(e,t,n){if(null!=t.value)return n.updateChild(e,t.value);{let r=null;return t.children.inorderTraversal(((t,i)=>{".priority"===t?(assert(null!==i.value,"Priority writes must always be leaf nodes"),r=i.value):n=applySubtreeWrite(pathChild(e,t),i,n);})),n.getChild(e).isEmpty()||null===r||(n=n.updateChild(pathChild(e,".priority"),r)),n}}function writeTreeChildWrites(e,t){return newWriteTreeRef(t,e)}function writeTreeRemoveWrite(e,t){const n=e.allWrites.findIndex((e=>e.writeId===t));assert(n>=0,"removeWrite called with nonexistent writeId.");const r=e.allWrites[n];e.allWrites.splice(n,1);let i=r.visible,o=!1,s=e.allWrites.length-1;for(;i&&s>=0;){const t=e.allWrites[s];t.visible&&(s>=n&&writeTreeRecordContainsPath_(t,r.path)?i=!1:pathContains(r.path,t.path)&&(o=!0)),s--;}if(i){if(o)return function writeTreeResetTree_(e){e.visibleWrites=writeTreeLayerTree_(e.allWrites,writeTreeDefaultFilter_,newEmptyPath()),e.allWrites.length>0?e.lastWriteId=e.allWrites[e.allWrites.length-1].writeId:e.lastWriteId=-1;}(e),!0;if(r.snap)e.visibleWrites=compoundWriteRemoveWrite(e.visibleWrites,r.path);else {each(r.children,(t=>{e.visibleWrites=compoundWriteRemoveWrite(e.visibleWrites,pathChild(r.path,t));}));}return !0}return !1}function writeTreeRecordContainsPath_(e,t){if(e.snap)return pathContains(e.path,t);for(const n in e.children)if(e.children.hasOwnProperty(n)&&pathContains(pathChild(e.path,n),t))return !0;return !1}function writeTreeDefaultFilter_(e){return e.visible}function writeTreeLayerTree_(e,t,n){let r=CompoundWrite.empty();for(let i=0;i<e.length;++i){const o=e[i];if(t(o)){const e=o.path;let t;if(o.snap)pathContains(n,e)?(t=newRelativePath(n,e),r=compoundWriteAddWrite(r,t,o.snap)):pathContains(e,n)&&(t=newRelativePath(e,n),r=compoundWriteAddWrite(r,newEmptyPath(),o.snap.getChild(t)));else {if(!o.children)throw assertionError("WriteRecord should have .snap or .children");if(pathContains(n,e))t=newRelativePath(n,e),r=compoundWriteAddWrites(r,t,o.children);else if(pathContains(e,n))if(t=newRelativePath(e,n),pathIsEmpty(t))r=compoundWriteAddWrites(r,newEmptyPath(),o.children);else {const e=safeGet(o.children,pathGetFront(t));if(e){const n=e.getChild(pathPopFront(t));r=compoundWriteAddWrite(r,newEmptyPath(),n);}}}}}return r}function writeTreeCalcCompleteEventCache(e,t,n,r,i){if(r||i){const o=compoundWriteChildCompoundWrite(e.visibleWrites,t);if(!i&&compoundWriteIsEmpty(o))return n;if(i||null!=n||compoundWriteHasCompleteWrite(o,newEmptyPath())){const filter=function(e){return (e.visible||i)&&(!r||!~r.indexOf(e.writeId))&&(pathContains(e.path,t)||pathContains(t,e.path))};return compoundWriteApply(writeTreeLayerTree_(e.allWrites,filter,t),n||ChildrenNode.EMPTY_NODE)}return null}{const r=compoundWriteGetCompleteNode(e.visibleWrites,t);if(null!=r)return r;{const r=compoundWriteChildCompoundWrite(e.visibleWrites,t);if(compoundWriteIsEmpty(r))return n;if(null!=n||compoundWriteHasCompleteWrite(r,newEmptyPath())){return compoundWriteApply(r,n||ChildrenNode.EMPTY_NODE)}return null}}}function writeTreeRefCalcCompleteEventCache(e,t,n,r){return writeTreeCalcCompleteEventCache(e.writeTree,e.treePath,t,n,r)}function writeTreeRefCalcCompleteEventChildren(e,t){return function writeTreeCalcCompleteEventChildren(e,t,n){let r=ChildrenNode.EMPTY_NODE;const i=compoundWriteGetCompleteNode(e.visibleWrites,t);if(i)return i.isLeafNode()||i.forEachChild(x,((e,t)=>{r=r.updateImmediateChild(e,t);})),r;if(n){const i=compoundWriteChildCompoundWrite(e.visibleWrites,t);return n.forEachChild(x,((e,t)=>{const n=compoundWriteApply(compoundWriteChildCompoundWrite(i,new Path(e)),t);r=r.updateImmediateChild(e,n);})),compoundWriteGetCompleteChildren(i).forEach((e=>{r=r.updateImmediateChild(e.name,e.node);})),r}return compoundWriteGetCompleteChildren(compoundWriteChildCompoundWrite(e.visibleWrites,t)).forEach((e=>{r=r.updateImmediateChild(e.name,e.node);})),r}(e.writeTree,e.treePath,t)}function writeTreeRefCalcEventCacheAfterServerOverwrite(e,t,n,r){return function writeTreeCalcEventCacheAfterServerOverwrite(e,t,n,r,i){assert(r||i,"Either existingEventSnap or existingServerSnap must exist");const o=pathChild(t,n);if(compoundWriteHasCompleteWrite(e.visibleWrites,o))return null;{const t=compoundWriteChildCompoundWrite(e.visibleWrites,o);return compoundWriteIsEmpty(t)?i.getChild(n):compoundWriteApply(t,i.getChild(n))}}(e.writeTree,e.treePath,t,n,r)}function writeTreeRefShadowingWrite(e,t){return function writeTreeShadowingWrite(e,t){return compoundWriteGetCompleteNode(e.visibleWrites,t)}(e.writeTree,pathChild(e.treePath,t))}function writeTreeRefCalcIndexedSlice(e,t,n,r,i,o){return function writeTreeCalcIndexedSlice(e,t,n,r,i,o,s){let a;const l=compoundWriteChildCompoundWrite(e.visibleWrites,t),h=compoundWriteGetCompleteNode(l,newEmptyPath());if(null!=h)a=h;else {if(null==n)return [];a=compoundWriteApply(l,n);}if(a=a.withIndex(s),a.isEmpty()||a.isLeafNode())return [];{const e=[],t=s.getCompare(),n=o?a.getReverseIteratorFrom(r,s):a.getIteratorFrom(r,s);let l=n.getNext();for(;l&&e.length<i;)0!==t(l,r)&&e.push(l),l=n.getNext();return e}}(e.writeTree,e.treePath,t,n,r,i,o)}function writeTreeRefCalcCompleteChild(e,t,n){return function writeTreeCalcCompleteChild(e,t,n,r){const i=pathChild(t,n),o=compoundWriteGetCompleteNode(e.visibleWrites,i);if(null!=o)return o;if(r.isCompleteForChild(n))return compoundWriteApply(compoundWriteChildCompoundWrite(e.visibleWrites,i),r.getNode().getImmediateChild(n));return null}(e.writeTree,e.treePath,t,n)}function writeTreeRefChild(e,t){return newWriteTreeRef(pathChild(e.treePath,t),e.writeTree)}function newWriteTreeRef(e,t){return {treePath:e,writeTree:t}}class ChildChangeAccumulator{constructor(){this.changeMap=new Map;}trackChildChange(e){const t=e.type,n=e.childName;assert("child_added"===t||"child_changed"===t||"child_removed"===t,"Only child changes supported for tracking"),assert(".priority"!==n,"Only non-priority child changes can be tracked.");const r=this.changeMap.get(n);if(r){const i=r.type;if("child_added"===t&&"child_removed"===i)this.changeMap.set(n,changeChildChanged(n,e.snapshotNode,r.snapshotNode));else if("child_removed"===t&&"child_added"===i)this.changeMap.delete(n);else if("child_removed"===t&&"child_changed"===i)this.changeMap.set(n,changeChildRemoved(n,r.oldSnap));else if("child_changed"===t&&"child_added"===i)this.changeMap.set(n,changeChildAdded(n,e.snapshotNode));else {if("child_changed"!==t||"child_changed"!==i)throw assertionError("Illegal combination of changes: "+e+" occurred after "+r);this.changeMap.set(n,changeChildChanged(n,e.snapshotNode,r.oldSnap));}}else this.changeMap.set(n,e);}getChanges(){return Array.from(this.changeMap.values())}}const Q=new class NoCompleteChildSource_{getCompleteChild(e){return null}getChildAfterChild(e,t,n){return null}};class WriteTreeCompleteChildSource{constructor(e,t,n=null){this.writes_=e,this.viewCache_=t,this.optCompleteServerCache_=n;}getCompleteChild(e){const t=this.viewCache_.eventCache;if(t.isCompleteForChild(e))return t.getNode().getImmediateChild(e);{const t=null!=this.optCompleteServerCache_?new CacheNode(this.optCompleteServerCache_,!0,!1):this.viewCache_.serverCache;return writeTreeRefCalcCompleteChild(this.writes_,e,t)}}getChildAfterChild(e,t,n){const r=null!=this.optCompleteServerCache_?this.optCompleteServerCache_:viewCacheGetCompleteServerSnap(this.viewCache_),i=writeTreeRefCalcIndexedSlice(this.writes_,r,t,1,n,e);return 0===i.length?null:i[0]}}function viewProcessorApplyOperation(e,t,n,r,i){const o=new ChildChangeAccumulator;let s,a;if(n.type===q.OVERWRITE){const l=n;l.source.fromUser?s=viewProcessorApplyUserOverwrite(e,t,l.path,l.snap,r,i,o):(assert(l.source.fromServer,"Unknown source."),a=l.source.tagged||t.serverCache.isFiltered()&&!pathIsEmpty(l.path),s=viewProcessorApplyServerOverwrite(e,t,l.path,l.snap,r,i,a,o));}else if(n.type===q.MERGE){const l=n;l.source.fromUser?s=function viewProcessorApplyUserMerge(e,t,n,r,i,o,s){let a=t;return r.foreach(((r,l)=>{const h=pathChild(n,r);viewProcessorCacheHasChild(t,pathGetFront(h))&&(a=viewProcessorApplyUserOverwrite(e,a,h,l,i,o,s));})),r.foreach(((r,l)=>{const h=pathChild(n,r);viewProcessorCacheHasChild(t,pathGetFront(h))||(a=viewProcessorApplyUserOverwrite(e,a,h,l,i,o,s));})),a}(e,t,l.path,l.children,r,i,o):(assert(l.source.fromServer,"Unknown source."),a=l.source.tagged||t.serverCache.isFiltered(),s=viewProcessorApplyServerMerge(e,t,l.path,l.children,r,i,a,o));}else if(n.type===q.ACK_USER_WRITE){const a=n;s=a.revert?function viewProcessorRevertUserWrite(e,t,n,r,i,o){let s;if(null!=writeTreeRefShadowingWrite(r,n))return t;{const a=new WriteTreeCompleteChildSource(r,t,i),l=t.eventCache.getNode();let h;if(pathIsEmpty(n)||".priority"===pathGetFront(n)){let n;if(t.serverCache.isFullyInitialized())n=writeTreeRefCalcCompleteEventCache(r,viewCacheGetCompleteServerSnap(t));else {const e=t.serverCache.getNode();assert(e instanceof ChildrenNode,"serverChildren would be complete if leaf node"),n=writeTreeRefCalcCompleteEventChildren(r,e);}n=n,h=e.filter.updateFullNode(l,n,o);}else {const i=pathGetFront(n);let c=writeTreeRefCalcCompleteChild(r,i,t.serverCache);null==c&&t.serverCache.isCompleteForChild(i)&&(c=l.getImmediateChild(i)),h=null!=c?e.filter.updateChild(l,i,c,pathPopFront(n),a,o):t.eventCache.getNode().hasChild(i)?e.filter.updateChild(l,i,ChildrenNode.EMPTY_NODE,pathPopFront(n),a,o):l,h.isEmpty()&&t.serverCache.isFullyInitialized()&&(s=writeTreeRefCalcCompleteEventCache(r,viewCacheGetCompleteServerSnap(t)),s.isLeafNode()&&(h=e.filter.updateFullNode(h,s,o)));}return s=t.serverCache.isFullyInitialized()||null!=writeTreeRefShadowingWrite(r,newEmptyPath()),viewCacheUpdateEventSnap(t,h,s,e.filter.filtersNodes())}}(e,t,a.path,r,i,o):function viewProcessorAckUserWrite(e,t,n,r,i,o,s){if(null!=writeTreeRefShadowingWrite(i,n))return t;const a=t.serverCache.isFiltered(),l=t.serverCache;if(null!=r.value){if(pathIsEmpty(n)&&l.isFullyInitialized()||l.isCompleteForPath(n))return viewProcessorApplyServerOverwrite(e,t,n,l.getNode().getChild(n),i,o,a,s);if(pathIsEmpty(n)){let r=new ImmutableTree(null);return l.getNode().forEachChild(b,((e,t)=>{r=r.set(new Path(e),t);})),viewProcessorApplyServerMerge(e,t,n,r,i,o,a,s)}return t}{let h=new ImmutableTree(null);return r.foreach(((e,t)=>{const r=pathChild(n,e);l.isCompleteForPath(r)&&(h=h.set(e,l.getNode().getChild(r)));})),viewProcessorApplyServerMerge(e,t,n,h,i,o,a,s)}}(e,t,a.path,a.affectedTree,r,i,o);}else {if(n.type!==q.LISTEN_COMPLETE)throw assertionError("Unknown operation type: "+n.type);s=function viewProcessorListenComplete(e,t,n,r,i){const o=t.serverCache,s=viewCacheUpdateServerSnap(t,o.getNode(),o.isFullyInitialized()||pathIsEmpty(n),o.isFiltered());return viewProcessorGenerateEventCacheAfterServerEvent(e,s,n,r,Q,i)}(e,t,n.path,r,o);}const l=o.getChanges();return function viewProcessorMaybeAddValueEvent(e,t,n){const r=t.eventCache;if(r.isFullyInitialized()){const i=r.getNode().isLeafNode()||r.getNode().isEmpty(),o=viewCacheGetCompleteEventSnap(e);(n.length>0||!e.eventCache.isFullyInitialized()||i&&!r.getNode().equals(o)||!r.getNode().getPriority().equals(o.getPriority()))&&n.push(changeValue(viewCacheGetCompleteEventSnap(t)));}}(t,s,l),{viewCache:s,changes:l}}function viewProcessorGenerateEventCacheAfterServerEvent(e,t,n,r,i,o){const s=t.eventCache;if(null!=writeTreeRefShadowingWrite(r,n))return t;{let a,l;if(pathIsEmpty(n))if(assert(t.serverCache.isFullyInitialized(),"If change path is empty, we must have complete server data"),t.serverCache.isFiltered()){const n=viewCacheGetCompleteServerSnap(t),i=writeTreeRefCalcCompleteEventChildren(r,n instanceof ChildrenNode?n:ChildrenNode.EMPTY_NODE);a=e.filter.updateFullNode(t.eventCache.getNode(),i,o);}else {const n=writeTreeRefCalcCompleteEventCache(r,viewCacheGetCompleteServerSnap(t));a=e.filter.updateFullNode(t.eventCache.getNode(),n,o);}else {const h=pathGetFront(n);if(".priority"===h){assert(1===pathGetLength(n),"Can't have a priority with additional path components");const i=s.getNode();l=t.serverCache.getNode();const o=writeTreeRefCalcEventCacheAfterServerOverwrite(r,n,i,l);a=null!=o?e.filter.updatePriority(i,o):s.getNode();}else {const c=pathPopFront(n);let d;if(s.isCompleteForChild(h)){l=t.serverCache.getNode();const e=writeTreeRefCalcEventCacheAfterServerOverwrite(r,n,s.getNode(),l);d=null!=e?s.getNode().getImmediateChild(h).updateChild(c,e):s.getNode().getImmediateChild(h);}else d=writeTreeRefCalcCompleteChild(r,h,t.serverCache);a=null!=d?e.filter.updateChild(s.getNode(),h,d,c,i,o):s.getNode();}}return viewCacheUpdateEventSnap(t,a,s.isFullyInitialized()||pathIsEmpty(n),e.filter.filtersNodes())}}function viewProcessorApplyServerOverwrite(e,t,n,r,i,o,s,a){const l=t.serverCache;let h;const c=s?e.filter:e.filter.getIndexedFilter();if(pathIsEmpty(n))h=c.updateFullNode(l.getNode(),r,null);else if(c.filtersNodes()&&!l.isFiltered()){const e=l.getNode().updateChild(n,r);h=c.updateFullNode(l.getNode(),e,null);}else {const e=pathGetFront(n);if(!l.isCompleteForPath(n)&&pathGetLength(n)>1)return t;const i=pathPopFront(n),o=l.getNode().getImmediateChild(e).updateChild(i,r);h=".priority"===e?c.updatePriority(l.getNode(),o):c.updateChild(l.getNode(),e,o,i,Q,null);}const d=viewCacheUpdateServerSnap(t,h,l.isFullyInitialized()||pathIsEmpty(n),c.filtersNodes());return viewProcessorGenerateEventCacheAfterServerEvent(e,d,n,i,new WriteTreeCompleteChildSource(i,d,o),a)}function viewProcessorApplyUserOverwrite(e,t,n,r,i,o,s){const a=t.eventCache;let l,h;const c=new WriteTreeCompleteChildSource(i,t,o);if(pathIsEmpty(n))h=e.filter.updateFullNode(t.eventCache.getNode(),r,s),l=viewCacheUpdateEventSnap(t,h,!0,e.filter.filtersNodes());else {const i=pathGetFront(n);if(".priority"===i)h=e.filter.updatePriority(t.eventCache.getNode(),r),l=viewCacheUpdateEventSnap(t,h,a.isFullyInitialized(),a.isFiltered());else {const o=pathPopFront(n),h=a.getNode().getImmediateChild(i);let d;if(pathIsEmpty(o))d=r;else {const e=c.getCompleteChild(i);d=null!=e?".priority"===pathGetBack(o)&&e.getChild(pathParent(o)).isEmpty()?e:e.updateChild(o,r):ChildrenNode.EMPTY_NODE;}if(h.equals(d))l=t;else {l=viewCacheUpdateEventSnap(t,e.filter.updateChild(a.getNode(),i,d,o,c,s),a.isFullyInitialized(),e.filter.filtersNodes());}}}return l}function viewProcessorCacheHasChild(e,t){return e.eventCache.isCompleteForChild(t)}function viewProcessorApplyMerge(e,t,n){return n.foreach(((e,n)=>{t=t.updateChild(e,n);})),t}function viewProcessorApplyServerMerge(e,t,n,r,i,o,s,a){if(t.serverCache.getNode().isEmpty()&&!t.serverCache.isFullyInitialized())return t;let l,h=t;l=pathIsEmpty(n)?r:new ImmutableTree(null).setTree(n,r);const c=t.serverCache.getNode();return l.children.inorderTraversal(((n,r)=>{if(c.hasChild(n)){const l=viewProcessorApplyMerge(0,t.serverCache.getNode().getImmediateChild(n),r);h=viewProcessorApplyServerOverwrite(e,h,new Path(n),l,i,o,s,a);}})),l.children.inorderTraversal(((n,r)=>{const l=!t.serverCache.isCompleteForChild(n)&&null===r.value;if(!c.hasChild(n)&&!l){const l=viewProcessorApplyMerge(0,t.serverCache.getNode().getImmediateChild(n),r);h=viewProcessorApplyServerOverwrite(e,h,new Path(n),l,i,o,s,a);}})),h}class View{constructor(e,t){this.query_=e,this.eventRegistrations_=[];const n=this.query_._queryParams,r=new IndexedFilter(n.getIndex()),i=function queryParamsGetNodeFilter(e){return e.loadsAllData()?new IndexedFilter(e.getIndex()):e.hasLimit()?new LimitedFilter(e):new RangedFilter(e)}(n);this.processor_=function newViewProcessor(e){return {filter:e}}(i);const o=t.serverCache,s=t.eventCache,a=r.updateFullNode(ChildrenNode.EMPTY_NODE,o.getNode(),null),l=i.updateFullNode(ChildrenNode.EMPTY_NODE,s.getNode(),null),h=new CacheNode(a,o.isFullyInitialized(),r.filtersNodes()),c=new CacheNode(l,s.isFullyInitialized(),i.filtersNodes());this.viewCache_=newViewCache(c,h),this.eventGenerator_=new EventGenerator(this.query_);}get query(){return this.query_}}function viewGetCompleteServerCache(e,t){const n=viewCacheGetCompleteServerSnap(e.viewCache_);return n&&(e.query._queryParams.loadsAllData()||!pathIsEmpty(t)&&!n.getImmediateChild(pathGetFront(t)).isEmpty())?n.getChild(t):null}function viewIsEmpty(e){return 0===e.eventRegistrations_.length}function viewRemoveEventRegistration(e,t,n){const r=[];if(n){assert(null==t,"A cancel should cancel all event registrations.");const i=e.query._path;e.eventRegistrations_.forEach((e=>{const t=e.createCancelEvent(n,i);t&&r.push(t);}));}if(t){let n=[];for(let r=0;r<e.eventRegistrations_.length;++r){const i=e.eventRegistrations_[r];if(i.matches(t)){if(t.hasAnyCallback()){n=n.concat(e.eventRegistrations_.slice(r+1));break}}else n.push(i);}e.eventRegistrations_=n;}else e.eventRegistrations_=[];return r}function viewApplyOperation(e,t,n,r){t.type===q.MERGE&&null!==t.source.queryId&&(assert(viewCacheGetCompleteServerSnap(e.viewCache_),"We should always have a full cache before handling merges"),assert(viewCacheGetCompleteEventSnap(e.viewCache_),"Missing event cache, even though we have a server cache"));const i=e.viewCache_,o=viewProcessorApplyOperation(e.processor_,i,t,n,r);return function viewProcessorAssertIndexed(e,t){assert(t.eventCache.getNode().isIndexed(e.filter.getIndex()),"Event snap not indexed"),assert(t.serverCache.getNode().isIndexed(e.filter.getIndex()),"Server snap not indexed");}(e.processor_,o.viewCache),assert(o.viewCache.serverCache.isFullyInitialized()||!i.serverCache.isFullyInitialized(),"Once a server snap is complete, it should never go back"),e.viewCache_=o.viewCache,viewGenerateEventsForChanges_(e,o.changes,o.viewCache.eventCache.getNode(),null)}function viewGenerateEventsForChanges_(e,t,n,r){const i=r?[r]:e.eventRegistrations_;return function eventGeneratorGenerateEventsForChanges(e,t,n,r){const i=[],o=[];return t.forEach((t=>{"child_changed"===t.type&&e.index_.indexedValueChanged(t.oldSnap,t.snapshotNode)&&o.push(function changeChildMoved(e,t){return {type:"child_moved",snapshotNode:t,childName:e}}(t.childName,t.snapshotNode));})),eventGeneratorGenerateEventsForType(e,i,"child_removed",t,r,n),eventGeneratorGenerateEventsForType(e,i,"child_added",t,r,n),eventGeneratorGenerateEventsForType(e,i,"child_moved",o,r,n),eventGeneratorGenerateEventsForType(e,i,"child_changed",t,r,n),eventGeneratorGenerateEventsForType(e,i,"value",t,r,n),i}(e.eventGenerator_,t,n,i)}let U,B;class SyncPoint{constructor(){this.views=new Map;}}function syncPointApplyOperation(e,t,n,r){const i=t.source.queryId;if(null!==i){const o=e.views.get(i);return assert(null!=o,"SyncTree gave us an op for an invalid query."),viewApplyOperation(o,t,n,r)}{let i=[];for(const o of e.views.values())i=i.concat(viewApplyOperation(o,t,n,r));return i}}function syncPointGetView(e,t,n,r,i){const o=t._queryIdentifier,s=e.views.get(o);if(!s){let e=writeTreeRefCalcCompleteEventCache(n,i?r:null),o=!1;e?o=!0:r instanceof ChildrenNode?(e=writeTreeRefCalcCompleteEventChildren(n,r),o=!1):(e=ChildrenNode.EMPTY_NODE,o=!1);const s=newViewCache(new CacheNode(e,o,!1),new CacheNode(r,i,!1));return new View(t,s)}return s}function syncPointAddEventRegistration(e,t,n,r,i,o){const s=syncPointGetView(e,t,r,i,o);return e.views.has(t._queryIdentifier)||e.views.set(t._queryIdentifier,s),function viewAddEventRegistration(e,t){e.eventRegistrations_.push(t);}(s,n),function viewGetInitialEvents(e,t){const n=e.viewCache_.eventCache,r=[];n.getNode().isLeafNode()||n.getNode().forEachChild(x,((e,t)=>{r.push(changeChildAdded(e,t));}));return n.isFullyInitialized()&&r.push(changeValue(n.getNode())),viewGenerateEventsForChanges_(e,r,n.getNode(),t)}(s,n)}function syncPointRemoveEventRegistration(e,t,n,r){const i=t._queryIdentifier,o=[];let s=[];const a=syncPointHasCompleteView(e);if("default"===i)for(const[t,i]of e.views.entries())s=s.concat(viewRemoveEventRegistration(i,n,r)),viewIsEmpty(i)&&(e.views.delete(t),i.query._queryParams.loadsAllData()||o.push(i.query));else {const t=e.views.get(i);t&&(s=s.concat(viewRemoveEventRegistration(t,n,r)),viewIsEmpty(t)&&(e.views.delete(i),t.query._queryParams.loadsAllData()||o.push(t.query)));}return a&&!syncPointHasCompleteView(e)&&o.push(new(function syncPointGetReferenceConstructor(){return assert(U,"Reference.ts has not been loaded"),U}())(t._repo,t._path)),{removed:o,events:s}}function syncPointGetQueryViews(e){const t=[];for(const n of e.views.values())n.query._queryParams.loadsAllData()||t.push(n);return t}function syncPointGetCompleteServerCache(e,t){let n=null;for(const r of e.views.values())n=n||viewGetCompleteServerCache(r,t);return n}function syncPointViewForQuery(e,t){if(t._queryParams.loadsAllData())return syncPointGetCompleteView(e);{const n=t._queryIdentifier;return e.views.get(n)}}function syncPointViewExistsForQuery(e,t){return null!=syncPointViewForQuery(e,t)}function syncPointHasCompleteView(e){return null!=syncPointGetCompleteView(e)}function syncPointGetCompleteView(e){for(const t of e.views.values())if(t.query._queryParams.loadsAllData())return t;return null}let V=1;class SyncTree{constructor(e){this.listenProvider_=e,this.syncPointTree_=new ImmutableTree(null),this.pendingWriteTree_=function newWriteTree(){return {visibleWrites:CompoundWrite.empty(),allWrites:[],lastWriteId:-1}}(),this.tagToQueryMap=new Map,this.queryToTagMap=new Map;}}function syncTreeApplyUserOverwrite(e,t,n,r,i){return function writeTreeAddOverwrite(e,t,n,r,i){assert(r>e.lastWriteId,"Stacking an older write on top of newer ones"),void 0===i&&(i=!0),e.allWrites.push({path:t,snap:n,writeId:r,visible:i}),i&&(e.visibleWrites=compoundWriteAddWrite(e.visibleWrites,t,n)),e.lastWriteId=r;}(e.pendingWriteTree_,t,n,r,i),i?syncTreeApplyOperationToSyncPoints_(e,new Overwrite({fromUser:!0,fromServer:!1,queryId:null,tagged:!1},t,n)):[]}function syncTreeApplyUserMerge(e,t,n,r){!function writeTreeAddMerge(e,t,n,r){assert(r>e.lastWriteId,"Stacking an older merge on top of newer ones"),e.allWrites.push({path:t,children:n,writeId:r,visible:!0}),e.visibleWrites=compoundWriteAddWrites(e.visibleWrites,t,n),e.lastWriteId=r;}(e.pendingWriteTree_,t,n,r);const i=ImmutableTree.fromObject(n);return syncTreeApplyOperationToSyncPoints_(e,new Merge({fromUser:!0,fromServer:!1,queryId:null,tagged:!1},t,i))}function syncTreeAckUserWrite(e,t,n=!1){const r=function writeTreeGetWrite(e,t){for(let n=0;n<e.allWrites.length;n++){const r=e.allWrites[n];if(r.writeId===t)return r}return null}(e.pendingWriteTree_,t);if(writeTreeRemoveWrite(e.pendingWriteTree_,t)){let t=new ImmutableTree(null);return null!=r.snap?t=t.set(newEmptyPath(),!0):each(r.children,(e=>{t=t.set(new Path(e),!0);})),syncTreeApplyOperationToSyncPoints_(e,new AckUserWrite(r.path,t,n))}return []}function syncTreeApplyServerOverwrite(e,t,n){return syncTreeApplyOperationToSyncPoints_(e,new Overwrite({fromUser:!1,fromServer:!0,queryId:null,tagged:!1},t,n))}function syncTreeRemoveEventRegistration(e,t,n,r,i=!1){const o=t._path,s=e.syncPointTree_.get(o);let a=[];if(s&&("default"===t._queryIdentifier||syncPointViewExistsForQuery(s,t))){const l=syncPointRemoveEventRegistration(s,t,n,r);(function syncPointIsEmpty(e){return 0===e.views.size})(s)&&(e.syncPointTree_=e.syncPointTree_.remove(o));const h=l.removed;if(a=l.events,!i){const n=-1!==h.findIndex((e=>e._queryParams.loadsAllData())),i=e.syncPointTree_.findOnPath(o,((e,t)=>syncPointHasCompleteView(t)));if(n&&!i){const t=e.syncPointTree_.subtree(o);if(!t.isEmpty()){const n=function syncTreeCollectDistinctViewsForSubTree_(e){return e.fold(((e,t,n)=>{if(t&&syncPointHasCompleteView(t)){return [syncPointGetCompleteView(t)]}{let e=[];return t&&(e=syncPointGetQueryViews(t)),each(n,((t,n)=>{e=e.concat(n);})),e}}))}(t);for(let t=0;t<n.length;++t){const r=n[t],i=r.query,o=syncTreeCreateListenerForView_(e,r);e.listenProvider_.startListening(syncTreeQueryForListening_(i),syncTreeTagForQuery(e,i),o.hashFn,o.onComplete);}}}if(!i&&h.length>0&&!r)if(n){const n=null;e.listenProvider_.stopListening(syncTreeQueryForListening_(t),n);}else h.forEach((t=>{const n=e.queryToTagMap.get(syncTreeMakeQueryKey_(t));e.listenProvider_.stopListening(syncTreeQueryForListening_(t),n);}));}!function syncTreeRemoveTags_(e,t){for(let n=0;n<t.length;++n){const r=t[n];if(!r._queryParams.loadsAllData()){const t=syncTreeMakeQueryKey_(r),n=e.queryToTagMap.get(t);e.queryToTagMap.delete(t),e.tagToQueryMap.delete(n);}}}(e,h);}return a}function syncTreeApplyTaggedQueryOverwrite(e,t,n,r){const i=syncTreeQueryKeyForTag_(e,r);if(null!=i){const r=syncTreeParseQueryKey_(i),o=r.path,s=r.queryId,a=newRelativePath(o,t);return syncTreeApplyTaggedOperation_(e,o,new Overwrite(newOperationSourceServerTaggedQuery(s),a,n))}return []}function syncTreeAddEventRegistration(e,t,n,r=!1){const i=t._path;let o=null,s=!1;e.syncPointTree_.foreachOnPath(i,((e,t)=>{const n=newRelativePath(e,i);o=o||syncPointGetCompleteServerCache(t,n),s=s||syncPointHasCompleteView(t);}));let a,l=e.syncPointTree_.get(i);if(l?(s=s||syncPointHasCompleteView(l),o=o||syncPointGetCompleteServerCache(l,newEmptyPath())):(l=new SyncPoint,e.syncPointTree_=e.syncPointTree_.set(i,l)),null!=o)a=!0;else {a=!1,o=ChildrenNode.EMPTY_NODE;e.syncPointTree_.subtree(i).foreachChild(((e,t)=>{const n=syncPointGetCompleteServerCache(t,newEmptyPath());n&&(o=o.updateImmediateChild(e,n));}));}const h=syncPointViewExistsForQuery(l,t);if(!h&&!t._queryParams.loadsAllData()){const n=syncTreeMakeQueryKey_(t);assert(!e.queryToTagMap.has(n),"View does not exist, but we have a tag");const r=function syncTreeGetNextQueryTag_(){return V++}();e.queryToTagMap.set(n,r),e.tagToQueryMap.set(r,n);}let c=syncPointAddEventRegistration(l,t,n,writeTreeChildWrites(e.pendingWriteTree_,i),o,a);if(!h&&!s&&!r){const n=syncPointViewForQuery(l,t);c=c.concat(function syncTreeSetupListener_(e,t,n){const r=t._path,i=syncTreeTagForQuery(e,t),o=syncTreeCreateListenerForView_(e,n),s=e.listenProvider_.startListening(syncTreeQueryForListening_(t),i,o.hashFn,o.onComplete),a=e.syncPointTree_.subtree(r);if(i)assert(!syncPointHasCompleteView(a.value),"If we're adding a query, it shouldn't be shadowed");else {const t=a.fold(((e,t,n)=>{if(!pathIsEmpty(e)&&t&&syncPointHasCompleteView(t))return [syncPointGetCompleteView(t).query];{let e=[];return t&&(e=e.concat(syncPointGetQueryViews(t).map((e=>e.query)))),each(n,((t,n)=>{e=e.concat(n);})),e}}));for(let n=0;n<t.length;++n){const r=t[n];e.listenProvider_.stopListening(syncTreeQueryForListening_(r),syncTreeTagForQuery(e,r));}}return s}(e,t,n));}return c}function syncTreeCalcCompleteEventCache(e,t,n){const r=e.pendingWriteTree_,i=e.syncPointTree_.findOnPath(t,((e,n)=>{const r=syncPointGetCompleteServerCache(n,newRelativePath(e,t));if(r)return r}));return writeTreeCalcCompleteEventCache(r,t,i,n,!0)}function syncTreeGetServerValue(e,t){const n=t._path;let r=null;e.syncPointTree_.foreachOnPath(n,((e,t)=>{const i=newRelativePath(e,n);r=r||syncPointGetCompleteServerCache(t,i);}));let i=e.syncPointTree_.get(n);i?r=r||syncPointGetCompleteServerCache(i,newEmptyPath()):(i=new SyncPoint,e.syncPointTree_=e.syncPointTree_.set(n,i));const o=null!=r,s=o?new CacheNode(r,!0,!1):null;return function viewGetCompleteNode(e){return viewCacheGetCompleteEventSnap(e.viewCache_)}(syncPointGetView(i,t,writeTreeChildWrites(e.pendingWriteTree_,t._path),o?s.getNode():ChildrenNode.EMPTY_NODE,o))}function syncTreeApplyOperationToSyncPoints_(e,t){return syncTreeApplyOperationHelper_(t,e.syncPointTree_,null,writeTreeChildWrites(e.pendingWriteTree_,newEmptyPath()))}function syncTreeApplyOperationHelper_(e,t,n,r){if(pathIsEmpty(e.path))return syncTreeApplyOperationDescendantsHelper_(e,t,n,r);{const i=t.get(newEmptyPath());null==n&&null!=i&&(n=syncPointGetCompleteServerCache(i,newEmptyPath()));let o=[];const s=pathGetFront(e.path),a=e.operationForChild(s),l=t.children.get(s);if(l&&a){const e=n?n.getImmediateChild(s):null,t=writeTreeRefChild(r,s);o=o.concat(syncTreeApplyOperationHelper_(a,l,e,t));}return i&&(o=o.concat(syncPointApplyOperation(i,e,r,n))),o}}function syncTreeApplyOperationDescendantsHelper_(e,t,n,r){const i=t.get(newEmptyPath());null==n&&null!=i&&(n=syncPointGetCompleteServerCache(i,newEmptyPath()));let o=[];return t.children.inorderTraversal(((t,i)=>{const s=n?n.getImmediateChild(t):null,a=writeTreeRefChild(r,t),l=e.operationForChild(t);l&&(o=o.concat(syncTreeApplyOperationDescendantsHelper_(l,i,s,a)));})),i&&(o=o.concat(syncPointApplyOperation(i,e,r,n))),o}function syncTreeCreateListenerForView_(e,t){const n=t.query,r=syncTreeTagForQuery(e,n);return {hashFn:()=>{const e=function viewGetServerCache(e){return e.viewCache_.serverCache.getNode()}(t)||ChildrenNode.EMPTY_NODE;return e.hash()},onComplete:t=>{if("ok"===t)return r?function syncTreeApplyTaggedListenComplete(e,t,n){const r=syncTreeQueryKeyForTag_(e,n);if(r){const n=syncTreeParseQueryKey_(r),i=n.path,o=n.queryId,s=newRelativePath(i,t);return syncTreeApplyTaggedOperation_(e,i,new ListenComplete(newOperationSourceServerTaggedQuery(o),s))}return []}(e,n._path,r):function syncTreeApplyListenComplete(e,t){return syncTreeApplyOperationToSyncPoints_(e,new ListenComplete({fromUser:!1,fromServer:!0,queryId:null,tagged:!1},t))}(e,n._path);{const r=function errorForServerCode(e,t){let n="Unknown Error";"too_big"===e?n="The data requested exceeds the maximum size that can be accessed with a single request.":"permission_denied"===e?n="Client doesn't have permission to access the desired data.":"unavailable"===e&&(n="The service is unavailable");const r=new Error(e+" at "+t._path.toString()+": "+n);return r.code=e.toUpperCase(),r}(t,n);return syncTreeRemoveEventRegistration(e,n,null,r)}}}}function syncTreeTagForQuery(e,t){const n=syncTreeMakeQueryKey_(t);return e.queryToTagMap.get(n)}function syncTreeMakeQueryKey_(e){return e._path.toString()+"$"+e._queryIdentifier}function syncTreeQueryKeyForTag_(e,t){return e.tagToQueryMap.get(t)}function syncTreeParseQueryKey_(e){const t=e.indexOf("$");return assert(-1!==t&&t<e.length-1,"Bad queryKey."),{queryId:e.substr(t+1),path:new Path(e.substr(0,t))}}function syncTreeApplyTaggedOperation_(e,t,n){const r=e.syncPointTree_.get(t);assert(r,"Missing sync point for query tag that we're tracking");return syncPointApplyOperation(r,n,writeTreeChildWrites(e.pendingWriteTree_,t),null)}function syncTreeQueryForListening_(e){return e._queryParams.loadsAllData()&&!e._queryParams.isDefault()?new(function syncTreeGetReferenceConstructor(){return assert(B,"Reference.ts has not been loaded"),B}())(e._repo,e._path):e}class ExistingValueProvider{constructor(e){this.node_=e;}getImmediateChild(e){const t=this.node_.getImmediateChild(e);return new ExistingValueProvider(t)}node(){return this.node_}}class DeferredValueProvider{constructor(e,t){this.syncTree_=e,this.path_=t;}getImmediateChild(e){const t=pathChild(this.path_,e);return new DeferredValueProvider(this.syncTree_,t)}node(){return syncTreeCalcCompleteEventCache(this.syncTree_,this.path_)}}const resolveDeferredLeafValue=function(e,t,n){return e&&"object"==typeof e?(assert(".sv"in e,"Unexpected leaf node or priority contents"),"string"==typeof e[".sv"]?resolveScalarDeferredValue(e[".sv"],t,n):"object"==typeof e[".sv"]?resolveComplexDeferredValue(e[".sv"],t):void assert(!1,"Unexpected server value: "+JSON.stringify(e,null,2))):e},resolveScalarDeferredValue=function(e,t,n){if("timestamp"===e)return n.timestamp;assert(!1,"Unexpected server value: "+e);},resolveComplexDeferredValue=function(e,t,n){e.hasOwnProperty("increment")||assert(!1,"Unexpected server value: "+JSON.stringify(e,null,2));const r=e.increment;"number"!=typeof r&&assert(!1,"Unexpected increment value: "+r);const i=t.node();if(assert(null!=i,"Expected ChildrenNode.EMPTY_NODE for nulls"),!i.isLeafNode())return r;const o=i.getValue();return "number"!=typeof o?r:o+r},resolveDeferredValueTree=function(e,t,n,r){return resolveDeferredValue(t,new DeferredValueProvider(n,e),r)},resolveDeferredValueSnapshot=function(e,t,n){return resolveDeferredValue(e,new ExistingValueProvider(t),n)};function resolveDeferredValue(e,t,n){const r=e.getPriority().val(),i=resolveDeferredLeafValue(r,t.getImmediateChild(".priority"),n);let o;if(e.isLeafNode()){const r=e,o=resolveDeferredLeafValue(r.getValue(),t,n);return o!==r.getValue()||i!==r.getPriority().val()?new LeafNode(o,nodeFromJSON(i)):e}{const r=e;return o=r,i!==r.getPriority().val()&&(o=o.updatePriority(new LeafNode(i))),r.forEachChild(x,((e,r)=>{const i=resolveDeferredValue(r,t.getImmediateChild(e),n);i!==r&&(o=o.updateImmediateChild(e,i));})),o}}class Tree{constructor(e="",t=null,n={children:{},childCount:0}){this.name=e,this.parent=t,this.node=n;}}function treeSubTree(e,t){let n=t instanceof Path?t:new Path(t),r=e,i=pathGetFront(n);for(;null!==i;){const e=safeGet(r.node.children,i)||{children:{},childCount:0};r=new Tree(i,r,e),n=pathPopFront(n),i=pathGetFront(n);}return r}function treeGetValue(e){return e.node.value}function treeSetValue(e,t){e.node.value=t,treeUpdateParents(e);}function treeHasChildren(e){return e.node.childCount>0}function treeForEachChild(e,t){each(e.node.children,((n,r)=>{t(new Tree(n,e,r));}));}function treeForEachDescendant(e,t,n,r){n&&!r&&t(e),treeForEachChild(e,(e=>{treeForEachDescendant(e,t,!0,r);})),n&&r&&t(e);}function treeGetPath(e){return new Path(null===e.parent?e.name:treeGetPath(e.parent)+"/"+e.name)}function treeUpdateParents(e){null!==e.parent&&function treeUpdateChild(e,t,n){const r=function treeIsEmpty(e){return void 0===treeGetValue(e)&&!treeHasChildren(e)}(n),i=contains(e.node.children,t);r&&i?(delete e.node.children[t],e.node.childCount--,treeUpdateParents(e)):r||i||(e.node.children[t]=n.node,e.node.childCount++,treeUpdateParents(e));}(e.parent,e.name,e);}const H$2=/[\[\].#$\/\u0000-\u001F\u007F]/,j=/[\[\].#$\u0000-\u001F\u007F]/,isValidKey=function(e){return "string"==typeof e&&0!==e.length&&!H$2.test(e)},isValidPathString=function(e){return "string"==typeof e&&0!==e.length&&!j.test(e)},isValidPriority=function(e){return null===e||"string"==typeof e||"number"==typeof e&&!isInvalidJSONNumber(e)||e&&"object"==typeof e&&contains(e,".sv")},validateFirebaseDataArg=function(e,t,n,r){r&&void 0===t||validateFirebaseData(errorPrefix(e,"value"),t,n);},validateFirebaseData=function(e,t,n){const r=n instanceof Path?new ValidationPath(n,e):n;if(void 0===t)throw new Error(e+"contains undefined "+validationPathToErrorString(r));if("function"==typeof t)throw new Error(e+"contains a function "+validationPathToErrorString(r)+" with contents = "+t.toString());if(isInvalidJSONNumber(t))throw new Error(e+"contains "+t.toString()+" "+validationPathToErrorString(r));if("string"==typeof t&&t.length>10485760/3&&stringLength(t)>10485760)throw new Error(e+"contains a string greater than 10485760 utf8 bytes "+validationPathToErrorString(r)+" ('"+t.substring(0,50)+"...')");if(t&&"object"==typeof t){let n=!1,i=!1;if(each(t,((t,o)=>{if(".value"===t)n=!0;else if(".priority"!==t&&".sv"!==t&&(i=!0,!isValidKey(t)))throw new Error(e+" contains an invalid key ("+t+") "+validationPathToErrorString(r)+'.  Keys must be non-empty strings and can\'t contain ".", "#", "$", "/", "[", or "]"');!function validationPathPush(e,t){e.parts_.length>0&&(e.byteLength_+=1),e.parts_.push(t),e.byteLength_+=stringLength(t),validationPathCheckValid(e);}(r,t),validateFirebaseData(e,o,r),function validationPathPop(e){const t=e.parts_.pop();e.byteLength_-=stringLength(t),e.parts_.length>0&&(e.byteLength_-=1);}(r);})),n&&i)throw new Error(e+' contains ".value" child '+validationPathToErrorString(r)+" in addition to actual children.")}},validateFirebaseMergeDataArg=function(e,t,n,r){if(r&&void 0===t)return;const i=errorPrefix(e,"values");if(!t||"object"!=typeof t||Array.isArray(t))throw new Error(i+" must be an object containing the children to replace.");const o=[];each(t,((e,t)=>{const r=new Path(e);if(validateFirebaseData(i,t,pathChild(n,r)),".priority"===pathGetBack(r)&&!isValidPriority(t))throw new Error(i+"contains an invalid value for '"+r.toString()+"', which must be a valid Firebase priority (a string, finite number, server value, or null).");o.push(r);})),function(e,t){let n,r;for(n=0;n<t.length;n++){r=t[n];const i=pathSlice(r);for(let t=0;t<i.length;t++)if(".priority"===i[t]&&t===i.length-1);else if(!isValidKey(i[t]))throw new Error(e+"contains an invalid key ("+i[t]+") in path "+r.toString()+'. Keys must be non-empty strings and can\'t contain ".", "#", "$", "/", "[", or "]"')}t.sort(pathCompare);let i=null;for(n=0;n<t.length;n++){if(r=t[n],null!==i&&pathContains(i,r))throw new Error(e+"contains a path "+i.toString()+" that is ancestor of another path "+r.toString());i=r;}}(i,o);},validatePriority=function(e,t,n){if(!n||void 0!==t){if(isInvalidJSONNumber(t))throw new Error(errorPrefix(e,"priority")+"is "+t.toString()+", but must be a valid Firebase priority (a string, finite number, server value, or null).");if(!isValidPriority(t))throw new Error(errorPrefix(e,"priority")+"must be a valid Firebase priority (a string, finite number, server value, or null).")}},validatePathString=function(e,t,n,r){if(!(r&&void 0===n||isValidPathString(n)))throw new Error(errorPrefix(e,t)+'was an invalid path = "'+n+'". Paths must be non-empty strings and can\'t contain ".", "#", "$", "[", or "]"')},validateWritablePath=function(e,t){if(".info"===pathGetFront(t))throw new Error(e+" failed = Can't modify data under /.info/")},validateUrl=function(e,t){const n=t.path.toString();if("string"!=typeof t.repoInfo.host||0===t.repoInfo.host.length||!isValidKey(t.repoInfo.namespace)&&"localhost"!==t.repoInfo.host.split(":")[0]||0!==n.length&&!function(e){return e&&(e=e.replace(/^\/*\.info(\/|$)/,"/")),isValidPathString(e)}(n))throw new Error(errorPrefix(e,"url")+'must be a valid firebase URL and the path can\'t contain ".", "#", "$", "[", or "]".')};class EventQueue{constructor(){this.eventLists_=[],this.recursionDepth_=0;}}function eventQueueQueueEvents(e,t){let n=null;for(let r=0;r<t.length;r++){const i=t[r],o=i.getPath();null===n||pathEquals(o,n.path)||(e.eventLists_.push(n),n=null),null===n&&(n={events:[],path:o}),n.events.push(i);}n&&e.eventLists_.push(n);}function eventQueueRaiseEventsAtPath(e,t,n){eventQueueQueueEvents(e,n),eventQueueRaiseQueuedEventsMatchingPredicate(e,(e=>pathEquals(e,t)));}function eventQueueRaiseEventsForChangedPath(e,t,n){eventQueueQueueEvents(e,n),eventQueueRaiseQueuedEventsMatchingPredicate(e,(e=>pathContains(e,t)||pathContains(t,e)));}function eventQueueRaiseQueuedEventsMatchingPredicate(e,t){e.recursionDepth_++;let n=!0;for(let r=0;r<e.eventLists_.length;r++){const i=e.eventLists_[r];if(i){t(i.path)?(eventListRaise(e.eventLists_[r]),e.eventLists_[r]=null):n=!1;}}n&&(e.eventLists_=[]),e.recursionDepth_--;}function eventListRaise(e){for(let t=0;t<e.events.length;t++){const n=e.events[t];if(null!==n){e.events[t]=null;const r=n.getEventRunner();y&&log("event: "+n.toString()),exceptionGuard(r);}}}class Repo{constructor(e,t,n,r){this.repoInfo_=e,this.forceRestClient_=t,this.authTokenProvider_=n,this.appCheckProvider_=r,this.dataUpdateCount=0,this.statsListener_=null,this.eventQueue_=new EventQueue,this.nextWriteId_=1,this.interceptServerDataCallback_=null,this.onDisconnect_=newSparseSnapshotTree(),this.transactionQueueTree_=new Tree,this.persistentConnection_=null,this.key=this.repoInfo_.toURLString();}toString(){return (this.repoInfo_.secure?"https://":"http://")+this.repoInfo_.host}}function repoStart(e,t,n){if(e.stats_=statsManagerGetCollection(e.repoInfo_),e.forceRestClient_||("object"==typeof window&&window.navigator&&window.navigator.userAgent||"").search(/googlebot|google webmaster tools|bingbot|yahoo! slurp|baiduspider|yandexbot|duckduckbot/i)>=0)e.server_=new ReadonlyRestClient(e.repoInfo_,((t,n,r,i)=>{repoOnDataUpdate(e,t,n,r,i);}),e.authTokenProvider_,e.appCheckProvider_),setTimeout((()=>repoOnConnectStatus(e,!0)),0);else {if(null!=n){if("object"!=typeof n)throw new Error("Only objects are supported for option databaseAuthVariableOverride");try{stringify(n);}catch(e){throw new Error("Invalid authOverride provided: "+e)}}e.persistentConnection_=new PersistentConnection(e.repoInfo_,t,((t,n,r,i)=>{repoOnDataUpdate(e,t,n,r,i);}),(t=>{repoOnConnectStatus(e,t);}),(t=>{!function repoOnServerInfoUpdate(e,t){each(t,((t,n)=>{repoUpdateInfo(e,t,n);}));}(e,t);}),e.authTokenProvider_,e.appCheckProvider_,n),e.server_=e.persistentConnection_;}e.authTokenProvider_.addTokenChangeListener((t=>{e.server_.refreshAuthToken(t);})),e.appCheckProvider_.addTokenChangeListener((t=>{e.server_.refreshAppCheckToken(t.token);})),e.statsReporter_=function statsManagerGetOrCreateReporter(e,t){const n=e.toString();return S[n]||(S[n]=t()),S[n]}(e.repoInfo_,(()=>new StatsReporter(e.stats_,e.server_))),e.infoData_=new SnapshotHolder,e.infoSyncTree_=new SyncTree({startListening:(t,n,r,i)=>{let o=[];const s=e.infoData_.getNode(t._path);return s.isEmpty()||(o=syncTreeApplyServerOverwrite(e.infoSyncTree_,t._path,s),setTimeout((()=>{i("ok");}),0)),o},stopListening:()=>{}}),repoUpdateInfo(e,"connected",!1),e.serverSyncTree_=new SyncTree({startListening:(t,n,r,i)=>(e.server_.listen(t,r,n,((n,r)=>{const o=i(n,r);eventQueueRaiseEventsForChangedPath(e.eventQueue_,t._path,o);})),[]),stopListening:(t,n)=>{e.server_.unlisten(t,n);}});}function repoServerTime(e){const t=e.infoData_.getNode(new Path(".info/serverTimeOffset")).val()||0;return (new Date).getTime()+t}function repoGenerateServerValues(e){return (t=(t={timestamp:repoServerTime(e)})||{}).timestamp=t.timestamp||(new Date).getTime(),t;var t;}function repoOnDataUpdate(e,t,n,r,i){e.dataUpdateCount++;const o=new Path(t);n=e.interceptServerDataCallback_?e.interceptServerDataCallback_(t,n):n;let s=[];if(i)if(r){const t=map(n,(e=>nodeFromJSON(e)));s=function syncTreeApplyTaggedQueryMerge(e,t,n,r){const i=syncTreeQueryKeyForTag_(e,r);if(i){const r=syncTreeParseQueryKey_(i),o=r.path,s=r.queryId,a=newRelativePath(o,t),l=ImmutableTree.fromObject(n);return syncTreeApplyTaggedOperation_(e,o,new Merge(newOperationSourceServerTaggedQuery(s),a,l))}return []}(e.serverSyncTree_,o,t,i);}else {const t=nodeFromJSON(n);s=syncTreeApplyTaggedQueryOverwrite(e.serverSyncTree_,o,t,i);}else if(r){const t=map(n,(e=>nodeFromJSON(e)));s=function syncTreeApplyServerMerge(e,t,n){const r=ImmutableTree.fromObject(n);return syncTreeApplyOperationToSyncPoints_(e,new Merge({fromUser:!1,fromServer:!0,queryId:null,tagged:!1},t,r))}(e.serverSyncTree_,o,t);}else {const t=nodeFromJSON(n);s=syncTreeApplyServerOverwrite(e.serverSyncTree_,o,t);}let a=o;s.length>0&&(a=repoRerunTransactions(e,o)),eventQueueRaiseEventsForChangedPath(e.eventQueue_,a,s);}function repoOnConnectStatus(e,t){repoUpdateInfo(e,"connected",t),!1===t&&function repoRunOnDisconnectEvents(e){repoLog(e,"onDisconnectEvents");const t=repoGenerateServerValues(e),n=newSparseSnapshotTree();sparseSnapshotTreeForEachTree(e.onDisconnect_,newEmptyPath(),((r,i)=>{const o=resolveDeferredValueTree(r,i,e.serverSyncTree_,t);sparseSnapshotTreeRemember(n,r,o);}));let r=[];sparseSnapshotTreeForEachTree(n,newEmptyPath(),((t,n)=>{r=r.concat(syncTreeApplyServerOverwrite(e.serverSyncTree_,t,n));const i=repoAbortTransactions(e,t);repoRerunTransactions(e,i);})),e.onDisconnect_=newSparseSnapshotTree(),eventQueueRaiseEventsForChangedPath(e.eventQueue_,newEmptyPath(),r);}(e);}function repoUpdateInfo(e,t,n){const r=new Path("/.info/"+t),i=nodeFromJSON(n);e.infoData_.updateSnapshot(r,i);const o=syncTreeApplyServerOverwrite(e.infoSyncTree_,r,i);eventQueueRaiseEventsForChangedPath(e.eventQueue_,r,o);}function repoGetNextWriteId(e){return e.nextWriteId_++}function repoSetWithPriority(e,t,n,r,i){repoLog(e,"set",{path:t.toString(),value:n,priority:r});const o=repoGenerateServerValues(e),s=nodeFromJSON(n,r),a=syncTreeCalcCompleteEventCache(e.serverSyncTree_,t),l=resolveDeferredValueSnapshot(s,a,o),h=repoGetNextWriteId(e),c=syncTreeApplyUserOverwrite(e.serverSyncTree_,t,l,h,!0);eventQueueQueueEvents(e.eventQueue_,c),e.server_.put(t.toString(),s.val(!0),((n,r)=>{const o="ok"===n;o||warn("set at "+t+" failed: "+n);const s=syncTreeAckUserWrite(e.serverSyncTree_,h,!o);eventQueueRaiseEventsForChangedPath(e.eventQueue_,t,s),repoCallOnCompleteCallback(e,i,n,r);}));const d=repoAbortTransactions(e,t);repoRerunTransactions(e,d),eventQueueRaiseEventsForChangedPath(e.eventQueue_,d,[]);}function repoOnDisconnectCancel(e,t,n){e.server_.onDisconnectCancel(t.toString(),((r,i)=>{"ok"===r&&sparseSnapshotTreeForget(e.onDisconnect_,t),repoCallOnCompleteCallback(e,n,r,i);}));}function repoOnDisconnectSet(e,t,n,r){const i=nodeFromJSON(n);e.server_.onDisconnectPut(t.toString(),i.val(!0),((n,o)=>{"ok"===n&&sparseSnapshotTreeRemember(e.onDisconnect_,t,i),repoCallOnCompleteCallback(e,r,n,o);}));}function repoRemoveEventCallbackForQuery(e,t,n){let r;r=".info"===pathGetFront(t._path)?syncTreeRemoveEventRegistration(e.infoSyncTree_,t,n):syncTreeRemoveEventRegistration(e.serverSyncTree_,t,n),eventQueueRaiseEventsAtPath(e.eventQueue_,t._path,r);}function repoInterrupt(e){e.persistentConnection_&&e.persistentConnection_.interrupt("repo_interrupt");}function repoLog(e,...t){let n="";e.persistentConnection_&&(n=e.persistentConnection_.id+":"),log(n,...t);}function repoCallOnCompleteCallback(e,t,n,r){t&&exceptionGuard((()=>{if("ok"===n)t(null);else {const e=(n||"error").toUpperCase();let i=e;r&&(i+=": "+r);const o=new Error(i);o.code=e,t(o);}}));}function repoGetLatestState(e,t,n){return syncTreeCalcCompleteEventCache(e.serverSyncTree_,t,n)||ChildrenNode.EMPTY_NODE}function repoSendReadyTransactions(e,t=e.transactionQueueTree_){if(t||repoPruneCompletedTransactionsBelowNode(e,t),treeGetValue(t)){const n=repoBuildTransactionQueue(e,t);assert(n.length>0,"Sending zero length transaction queue");n.every((e=>0===e.status))&&function repoSendTransactionQueue(e,t,n){const r=n.map((e=>e.currentWriteId)),i=repoGetLatestState(e,t,r);let o=i;const s=i.hash();for(let e=0;e<n.length;e++){const r=n[e];assert(0===r.status,"tryToSendTransactionQueue_: items in queue should all be run."),r.status=1,r.retryCount++;const i=newRelativePath(t,r.path);o=o.updateChild(i,r.currentOutputSnapshotRaw);}const a=o.val(!0),l=t;e.server_.put(l.toString(),a,(r=>{repoLog(e,"transaction put response",{path:l.toString(),status:r});let i=[];if("ok"===r){const r=[];for(let t=0;t<n.length;t++)n[t].status=2,i=i.concat(syncTreeAckUserWrite(e.serverSyncTree_,n[t].currentWriteId)),n[t].onComplete&&r.push((()=>n[t].onComplete(null,!0,n[t].currentOutputSnapshotResolved))),n[t].unwatcher();repoPruneCompletedTransactionsBelowNode(e,treeSubTree(e.transactionQueueTree_,t)),repoSendReadyTransactions(e,e.transactionQueueTree_),eventQueueRaiseEventsForChangedPath(e.eventQueue_,t,i);for(let e=0;e<r.length;e++)exceptionGuard(r[e]);}else {if("datastale"===r)for(let e=0;e<n.length;e++)3===n[e].status?n[e].status=4:n[e].status=0;else {warn("transaction at "+l.toString()+" failed: "+r);for(let e=0;e<n.length;e++)n[e].status=4,n[e].abortReason=r;}repoRerunTransactions(e,t);}}),s);}(e,treeGetPath(t),n);}else treeHasChildren(t)&&treeForEachChild(t,(t=>{repoSendReadyTransactions(e,t);}));}function repoRerunTransactions(e,t){const n=repoGetAncestorTransactionNode(e,t),r=treeGetPath(n);return function repoRerunTransactionQueue(e,t,n){if(0===t.length)return;const r=[];let i=[];const o=t.filter((e=>0===e.status)).map((e=>e.currentWriteId));for(let a=0;a<t.length;a++){const l=t[a],h=newRelativePath(n,l.path);let c,d=!1;if(assert(null!==h,"rerunTransactionsUnderNode_: relativePath should not be null."),4===l.status)d=!0,c=l.abortReason,i=i.concat(syncTreeAckUserWrite(e.serverSyncTree_,l.currentWriteId,!0));else if(0===l.status)if(l.retryCount>=25)d=!0,c="maxretry",i=i.concat(syncTreeAckUserWrite(e.serverSyncTree_,l.currentWriteId,!0));else {const n=repoGetLatestState(e,l.path,o);l.currentInputSnapshot=n;const r=t[a].update(n.val());if(void 0!==r){validateFirebaseData("transaction failed: Data returned ",r,l.path);let t=nodeFromJSON(r);"object"==typeof r&&null!=r&&contains(r,".priority")||(t=t.updatePriority(n.getPriority()));const s=l.currentWriteId,a=repoGenerateServerValues(e),h=resolveDeferredValueSnapshot(t,n,a);l.currentOutputSnapshotRaw=t,l.currentOutputSnapshotResolved=h,l.currentWriteId=repoGetNextWriteId(e),o.splice(o.indexOf(s),1),i=i.concat(syncTreeApplyUserOverwrite(e.serverSyncTree_,l.path,h,l.currentWriteId,l.applyLocally)),i=i.concat(syncTreeAckUserWrite(e.serverSyncTree_,s,!0));}else d=!0,c="nodata",i=i.concat(syncTreeAckUserWrite(e.serverSyncTree_,l.currentWriteId,!0));}eventQueueRaiseEventsForChangedPath(e.eventQueue_,n,i),i=[],d&&(t[a].status=2,s=t[a].unwatcher,setTimeout(s,Math.floor(0)),t[a].onComplete&&("nodata"===c?r.push((()=>t[a].onComplete(null,!1,t[a].currentInputSnapshot))):r.push((()=>t[a].onComplete(new Error(c),!1,null)))));}var s;repoPruneCompletedTransactionsBelowNode(e,e.transactionQueueTree_);for(let e=0;e<r.length;e++)exceptionGuard(r[e]);repoSendReadyTransactions(e,e.transactionQueueTree_);}(e,repoBuildTransactionQueue(e,n),r),r}function repoGetAncestorTransactionNode(e,t){let n,r=e.transactionQueueTree_;for(n=pathGetFront(t);null!==n&&void 0===treeGetValue(r);)r=treeSubTree(r,n),n=pathGetFront(t=pathPopFront(t));return r}function repoBuildTransactionQueue(e,t){const n=[];return repoAggregateTransactionQueuesForNode(e,t,n),n.sort(((e,t)=>e.order-t.order)),n}function repoAggregateTransactionQueuesForNode(e,t,n){const r=treeGetValue(t);if(r)for(let e=0;e<r.length;e++)n.push(r[e]);treeForEachChild(t,(t=>{repoAggregateTransactionQueuesForNode(e,t,n);}));}function repoPruneCompletedTransactionsBelowNode(e,t){const n=treeGetValue(t);if(n){let e=0;for(let t=0;t<n.length;t++)2!==n[t].status&&(n[e]=n[t],e++);n.length=e,treeSetValue(t,n.length>0?n:void 0);}treeForEachChild(t,(t=>{repoPruneCompletedTransactionsBelowNode(e,t);}));}function repoAbortTransactions(e,t){const n=treeGetPath(repoGetAncestorTransactionNode(e,t)),r=treeSubTree(e.transactionQueueTree_,t);return function treeForEachAncestor(e,t,n){let r=n?e:e.parent;for(;null!==r;){if(t(r))return !0;r=r.parent;}return !1}(r,(t=>{repoAbortTransactionsOnNode(e,t);})),repoAbortTransactionsOnNode(e,r),treeForEachDescendant(r,(t=>{repoAbortTransactionsOnNode(e,t);})),n}function repoAbortTransactionsOnNode(e,t){const n=treeGetValue(t);if(n){const r=[];let i=[],o=-1;for(let t=0;t<n.length;t++)3===n[t].status||(1===n[t].status?(assert(o===t-1,"All SENT items should be at beginning of queue."),o=t,n[t].status=3,n[t].abortReason="set"):(assert(0===n[t].status,"Unexpected transaction status in abort"),n[t].unwatcher(),i=i.concat(syncTreeAckUserWrite(e.serverSyncTree_,n[t].currentWriteId,!0)),n[t].onComplete&&r.push(n[t].onComplete.bind(null,new Error("set"),!1,null))));-1===o?treeSetValue(t,void 0):n.length=o+1,eventQueueRaiseEventsForChangedPath(e.eventQueue_,treeGetPath(t),i);for(let e=0;e<r.length;e++)exceptionGuard(r[e]);}}const parseRepoInfo=function(e,t){const n=parseDatabaseURL(e),r=n.namespace;"firebase.com"===n.domain&&fatal(n.host+" is no longer supported. Please use <YOUR FIREBASE>.firebaseio.com instead"),r&&"undefined"!==r||"localhost"===n.domain||fatal("Cannot parse Firebase url. Please use https://<YOUR FIREBASE>.firebaseio.com"),n.secure||"undefined"!=typeof window&&window.location&&window.location.protocol&&-1!==window.location.protocol.indexOf("https:")&&warn("Insecure Firebase access from a secure page. Please use https in calls to new Firebase().");const i="ws"===n.scheme||"wss"===n.scheme;return {repoInfo:new RepoInfo(n.host,n.secure,r,i,t,"",r!==n.subdomain),path:new Path(n.pathString)}},parseDatabaseURL=function(e){let t="",n="",r="",i="",o="",s=!0,a="https",l=443;if("string"==typeof e){let h=e.indexOf("//");h>=0&&(a=e.substring(0,h-1),e=e.substring(h+2));let c=e.indexOf("/");-1===c&&(c=e.length);let d=e.indexOf("?");-1===d&&(d=e.length),t=e.substring(0,Math.min(c,d)),c<d&&(i=function decodePath(e){let t="";const n=e.split("/");for(let e=0;e<n.length;e++)if(n[e].length>0){let r=n[e];try{r=decodeURIComponent(r.replace(/\+/g," "));}catch(e){}t+="/"+r;}return t}(e.substring(c,d)));const u=function decodeQuery(e){const t={};"?"===e.charAt(0)&&(e=e.substring(1));for(const n of e.split("&")){if(0===n.length)continue;const r=n.split("=");2===r.length?t[decodeURIComponent(r[0])]=decodeURIComponent(r[1]):warn(`Invalid query segment '${n}' in query '${e}'`);}return t}(e.substring(Math.min(e.length,d)));h=t.indexOf(":"),h>=0?(s="https"===a||"wss"===a,l=parseInt(t.substring(h+1),10)):h=t.length;const p=t.slice(0,h);if("localhost"===p.toLowerCase())n="localhost";else if(p.split(".").length<=2)n=p;else {const e=t.indexOf(".");r=t.substring(0,e).toLowerCase(),n=t.substring(e+1),o=r;}"ns"in u&&(o=u.ns);}return {host:t,port:l,domain:n,subdomain:r,secure:s,scheme:a,pathString:i,namespace:o}},z="-0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ_abcdefghijklmnopqrstuvwxyz",K=function(){let e=0;const t=[];return function(n){const r=n===e;let i;e=n;const o=new Array(8);for(i=7;i>=0;i--)o[i]=z.charAt(n%64),n=Math.floor(n/64);assert(0===n,"Cannot push at time == 0");let s=o.join("");if(r){for(i=11;i>=0&&63===t[i];i--)t[i]=0;t[i]++;}else for(i=0;i<12;i++)t[i]=Math.floor(64*Math.random());for(i=0;i<12;i++)s+=z.charAt(t[i]);return assert(20===s.length,"nextPushId: Length should be 20."),s}}();class DataEvent{constructor(e,t,n,r){this.eventType=e,this.eventRegistration=t,this.snapshot=n,this.prevName=r;}getPath(){const e=this.snapshot.ref;return "value"===this.eventType?e._path:e.parent._path}getEventType(){return this.eventType}getEventRunner(){return this.eventRegistration.getEventRunner(this)}toString(){return this.getPath().toString()+":"+this.eventType+":"+stringify(this.snapshot.exportVal())}}class CancelEvent{constructor(e,t,n){this.eventRegistration=e,this.error=t,this.path=n;}getPath(){return this.path}getEventType(){return "cancel"}getEventRunner(){return this.eventRegistration.getEventRunner(this)}toString(){return this.path.toString()+":cancel"}}class CallbackContext{constructor(e,t){this.snapshotCallback=e,this.cancelCallback=t;}onValue(e,t){this.snapshotCallback.call(null,e,t);}onCancel(e){return assert(this.hasCancelCallback,"Raising a cancel event on a listener with no cancel callback"),this.cancelCallback.call(null,e)}get hasCancelCallback(){return !!this.cancelCallback}matches(e){return this.snapshotCallback===e.snapshotCallback||void 0!==this.snapshotCallback.userCallback&&this.snapshotCallback.userCallback===e.snapshotCallback.userCallback&&this.snapshotCallback.context===e.snapshotCallback.context}}class OnDisconnect{constructor(e,t){this._repo=e,this._path=t;}cancel(){const e=new Deferred;return repoOnDisconnectCancel(this._repo,this._path,e.wrapCallback((()=>{}))),e.promise}remove(){validateWritablePath("OnDisconnect.remove",this._path);const e=new Deferred;return repoOnDisconnectSet(this._repo,this._path,null,e.wrapCallback((()=>{}))),e.promise}set(e){validateWritablePath("OnDisconnect.set",this._path),validateFirebaseDataArg("OnDisconnect.set",e,this._path,!1);const t=new Deferred;return repoOnDisconnectSet(this._repo,this._path,e,t.wrapCallback((()=>{}))),t.promise}setWithPriority(e,t){validateWritablePath("OnDisconnect.setWithPriority",this._path),validateFirebaseDataArg("OnDisconnect.setWithPriority",e,this._path,!1),validatePriority("OnDisconnect.setWithPriority",t,!1);const n=new Deferred;return function repoOnDisconnectSetWithPriority(e,t,n,r,i){const o=nodeFromJSON(n,r);e.server_.onDisconnectPut(t.toString(),o.val(!0),((n,r)=>{"ok"===n&&sparseSnapshotTreeRemember(e.onDisconnect_,t,o),repoCallOnCompleteCallback(0,i,n,r);}));}(this._repo,this._path,e,t,n.wrapCallback((()=>{}))),n.promise}update(e){validateWritablePath("OnDisconnect.update",this._path),validateFirebaseMergeDataArg("OnDisconnect.update",e,this._path,!1);const t=new Deferred;return function repoOnDisconnectUpdate(e,t,n,r){if(isEmpty(n))return log("onDisconnect().update() called with empty data.  Don't do anything."),void repoCallOnCompleteCallback(0,r,"ok",void 0);e.server_.onDisconnectMerge(t.toString(),n,((i,o)=>{"ok"===i&&each(n,((n,r)=>{const i=nodeFromJSON(r);sparseSnapshotTreeRemember(e.onDisconnect_,pathChild(t,n),i);})),repoCallOnCompleteCallback(0,r,i,o);}));}(this._repo,this._path,e,t.wrapCallback((()=>{}))),t.promise}}class QueryImpl{constructor(e,t,n,r){this._repo=e,this._path=t,this._queryParams=n,this._orderByCalled=r;}get key(){return pathIsEmpty(this._path)?null:pathGetBack(this._path)}get ref(){return new ReferenceImpl(this._repo,this._path)}get _queryIdentifier(){const e=queryParamsGetQueryObject(this._queryParams),t=ObjectToUniqueKey(e);return "{}"===t?"default":t}get _queryObject(){return queryParamsGetQueryObject(this._queryParams)}isEqual(e){if(!((e=getModularInstance(e))instanceof QueryImpl))return !1;const t=this._repo===e._repo,n=pathEquals(this._path,e._path),r=this._queryIdentifier===e._queryIdentifier;return t&&n&&r}toJSON(){return this.toString()}toString(){return this._repo.toString()+function pathToUrlEncodedString(e){let t="";for(let n=e.pieceNum_;n<e.pieces_.length;n++)""!==e.pieces_[n]&&(t+="/"+encodeURIComponent(String(e.pieces_[n])));return t||"/"}(this._path)}}class ReferenceImpl extends QueryImpl{constructor(e,t){super(e,t,new QueryParams,!1);}get parent(){const e=pathParent(this._path);return null===e?null:new ReferenceImpl(this._repo,e)}get root(){let e=this;for(;null!==e.parent;)e=e.parent;return e}}class DataSnapshot{constructor(e,t,n){this._node=e,this.ref=t,this._index=n;}get priority(){return this._node.getPriority().val()}get key(){return this.ref.key}get size(){return this._node.numChildren()}child(e){const t=new Path(e),n=child(this.ref,e);return new DataSnapshot(this._node.getChild(t),n,x)}exists(){return !this._node.isEmpty()}exportVal(){return this._node.val(!0)}forEach(e){if(this._node.isLeafNode())return !1;return !!this._node.forEachChild(this._index,((t,n)=>e(new DataSnapshot(n,child(this.ref,t),x))))}hasChild(e){const t=new Path(e);return !this._node.getChild(t).isEmpty()}hasChildren(){return !this._node.isLeafNode()&&!this._node.isEmpty()}toJSON(){return this.exportVal()}val(){return this._node.val()}}function ref(e,t){return (e=getModularInstance(e))._checkNotDeleted("ref"),void 0!==t?child(e._root,t):e._root}function child(e,t){var n,r,i,o;return null===pathGetFront((e=getModularInstance(e))._path)?(n="child",r="path",o=!1,(i=t)&&(i=i.replace(/^\/*\.info(\/|$)/,"/")),validatePathString(n,r,i,o)):validatePathString("child","path",t,!1),new ReferenceImpl(e._repo,pathChild(e._path,t))}function onDisconnect(e){return e=getModularInstance(e),new OnDisconnect(e._repo,e._path)}function push(e,t){e=getModularInstance(e),validateWritablePath("push",e._path),validateFirebaseDataArg("push",t,e._path,!0);const n=repoServerTime(e._repo),r=K(n),i=child(e,r),o=child(e,r);let s;return s=null!=t?set(o,t).then((()=>o)):Promise.resolve(o),i.then=s.then.bind(s),i.catch=s.then.bind(s,void 0),i}function remove(e){return validateWritablePath("remove",e._path),set(e,null)}function set(e,t){e=getModularInstance(e),validateWritablePath("set",e._path),validateFirebaseDataArg("set",t,e._path,!1);const n=new Deferred;return repoSetWithPriority(e._repo,e._path,t,null,n.wrapCallback((()=>{}))),n.promise}function update(e,t){validateFirebaseMergeDataArg("update",t,e._path,!1);const n=new Deferred;return function repoUpdate(e,t,n,r){repoLog(e,"update",{path:t.toString(),value:n});let i=!0;const o=repoGenerateServerValues(e),s={};if(each(n,((n,r)=>{i=!1,s[n]=resolveDeferredValueTree(pathChild(t,n),nodeFromJSON(r),e.serverSyncTree_,o);})),i)log("update() called with empty data.  Don't do anything."),repoCallOnCompleteCallback(0,r,"ok",void 0);else {const i=repoGetNextWriteId(e),o=syncTreeApplyUserMerge(e.serverSyncTree_,t,s,i);eventQueueQueueEvents(e.eventQueue_,o),e.server_.merge(t.toString(),n,((n,o)=>{const s="ok"===n;s||warn("update at "+t+" failed: "+n);const a=syncTreeAckUserWrite(e.serverSyncTree_,i,!s),l=a.length>0?repoRerunTransactions(e,t):t;eventQueueRaiseEventsForChangedPath(e.eventQueue_,l,a),repoCallOnCompleteCallback(0,r,n,o);})),each(n,(n=>{const r=repoAbortTransactions(e,pathChild(t,n));repoRerunTransactions(e,r);})),eventQueueRaiseEventsForChangedPath(e.eventQueue_,t,[]);}}(e._repo,e._path,t,n.wrapCallback((()=>{}))),n.promise}function get(e){e=getModularInstance(e);const t=new CallbackContext((()=>{})),n=new ValueEventRegistration(t);return function repoGetValue(e,t,n){const r=syncTreeGetServerValue(e.serverSyncTree_,t);return null!=r?Promise.resolve(r):e.server_.get(t).then((r=>{const i=nodeFromJSON(r).withIndex(t._queryParams.getIndex());let o;if(syncTreeAddEventRegistration(e.serverSyncTree_,t,n,!0),t._queryParams.loadsAllData())o=syncTreeApplyServerOverwrite(e.serverSyncTree_,t._path,i);else {const n=syncTreeTagForQuery(e.serverSyncTree_,t);o=syncTreeApplyTaggedQueryOverwrite(e.serverSyncTree_,t._path,i,n);}return eventQueueRaiseEventsForChangedPath(e.eventQueue_,t._path,o),syncTreeRemoveEventRegistration(e.serverSyncTree_,t,n,null,!0),i}),(n=>(repoLog(e,"get for query "+stringify(t)+" failed: "+n),Promise.reject(new Error(n)))))}(e._repo,e,n).then((t=>new DataSnapshot(t,new ReferenceImpl(e._repo,e._path),e._queryParams.getIndex())))}class ValueEventRegistration{constructor(e){this.callbackContext=e;}respondsTo(e){return "value"===e}createEvent(e,t){const n=t._queryParams.getIndex();return new DataEvent("value",this,new DataSnapshot(e.snapshotNode,new ReferenceImpl(t._repo,t._path),n))}getEventRunner(e){return "cancel"===e.getEventType()?()=>this.callbackContext.onCancel(e.error):()=>this.callbackContext.onValue(e.snapshot,null)}createCancelEvent(e,t){return this.callbackContext.hasCancelCallback?new CancelEvent(this,e,t):null}matches(e){return e instanceof ValueEventRegistration&&(!e.callbackContext||!this.callbackContext||e.callbackContext.matches(this.callbackContext))}hasAnyCallback(){return null!==this.callbackContext}}class ChildEventRegistration{constructor(e,t){this.eventType=e,this.callbackContext=t;}respondsTo(e){let t="children_added"===e?"child_added":e;return t="children_removed"===t?"child_removed":t,this.eventType===t}createCancelEvent(e,t){return this.callbackContext.hasCancelCallback?new CancelEvent(this,e,t):null}createEvent(e,t){assert(null!=e.childName,"Child events should have a childName.");const n=child(new ReferenceImpl(t._repo,t._path),e.childName),r=t._queryParams.getIndex();return new DataEvent(e.type,this,new DataSnapshot(e.snapshotNode,n,r),e.prevName)}getEventRunner(e){return "cancel"===e.getEventType()?()=>this.callbackContext.onCancel(e.error):()=>this.callbackContext.onValue(e.snapshot,e.prevName)}matches(e){return e instanceof ChildEventRegistration&&(this.eventType===e.eventType&&(!this.callbackContext||!e.callbackContext||this.callbackContext.matches(e.callbackContext)))}hasAnyCallback(){return !!this.callbackContext}}function addEventListener(e,t,n,r,i){let o;if("object"==typeof r&&(o=void 0,i=r),"function"==typeof r&&(o=r),i&&i.onlyOnce){const t=n,onceCallback=(n,r)=>{repoRemoveEventCallbackForQuery(e._repo,e,a),t(n,r);};onceCallback.userCallback=n.userCallback,onceCallback.context=n.context,n=onceCallback;}const s=new CallbackContext(n,o||void 0),a="value"===t?new ValueEventRegistration(s):new ChildEventRegistration(t,s);return function repoAddEventCallbackForQuery(e,t,n){let r;r=".info"===pathGetFront(t._path)?syncTreeAddEventRegistration(e.infoSyncTree_,t,n):syncTreeAddEventRegistration(e.serverSyncTree_,t,n),eventQueueRaiseEventsAtPath(e.eventQueue_,t._path,r);}(e._repo,e,a),()=>repoRemoveEventCallbackForQuery(e._repo,e,a)}function onValue(e,t,n,r){return addEventListener(e,"value",t,n,r)}!function syncPointSetReferenceConstructor(e){assert(!U,"__referenceConstructor has already been defined"),U=e;}(ReferenceImpl),function syncTreeSetReferenceConstructor(e){assert(!B,"__referenceConstructor has already been defined"),B=e;}(ReferenceImpl);const Y={};let $=!1;function repoManagerDatabaseFromApp(e,t,n,r,i){let o=r||e.options.databaseURL;void 0===o&&(e.options.projectId||fatal("Can't determine Firebase Database URL. Be sure to include  a Project ID when calling firebase.initializeApp()."),log("Using default host for project ",e.options.projectId),o=`${e.options.projectId}-default-rtdb.firebaseio.com`);let s,a,l=parseRepoInfo(o,i),h=l.repoInfo;"undefined"!=typeof process&&process.env&&(a=process.env.FIREBASE_DATABASE_EMULATOR_HOST),a?(s=!0,o=`http://${a}?ns=${h.namespace}`,l=parseRepoInfo(o,i),h=l.repoInfo):s=!l.repoInfo.secure;const c=i&&s?new EmulatorTokenProvider(EmulatorTokenProvider.OWNER):new FirebaseAuthTokenProvider(e.name,e.options,t);validateUrl("Invalid Firebase Database URL",l),pathIsEmpty(l.path)||fatal("Database URL must point to the root of a Firebase Database (not including a child path).");const d=function repoManagerCreateRepo(e,t,n,r){let i=Y[t.name];i||(i={},Y[t.name]=i);let o=i[e.toURLString()];o&&fatal("Database initialized multiple times. Please make sure the format of the database URL matches with each database() call.");return o=new Repo(e,$,n,r),i[e.toURLString()]=o,o}(h,e,c,new AppCheckTokenProvider(e.name,n));return new Database(d,e)}class Database{constructor(e,t){this._repoInternal=e,this.app=t,this.type="database",this._instanceStarted=!1;}get _repo(){return this._instanceStarted||(repoStart(this._repoInternal,this.app.options.appId,this.app.options.databaseAuthVariableOverride),this._instanceStarted=!0),this._repoInternal}get _root(){return this._rootInternal||(this._rootInternal=new ReferenceImpl(this._repo,newEmptyPath())),this._rootInternal}_delete(){return null!==this._rootInternal&&(!function repoManagerDeleteRepo(e,t){const n=Y[t];n&&n[e.key]===e||fatal(`Database ${t}(${e.repoInfo_}) has already been deleted.`),repoInterrupt(e),delete n[e.key];}(this._repo,this.app.name),this._repoInternal=null,this._rootInternal=null),Promise.resolve()}_checkNotDeleted(e){null===this._rootInternal&&fatal("Cannot call "+e+" on a deleted database.");}}function getDatabase(t=getApp(),n){const r=_getProvider(t,"database").getImmediate({identifier:n});if(!r._instanceStarted){const e=getDefaultEmulatorHostnameAndPort("database");e&&connectDatabaseEmulator(r,...e);}return r}function connectDatabaseEmulator(e,t,n,r={}){(e=getModularInstance(e))._checkNotDeleted("useEmulator"),e._instanceStarted&&fatal("Cannot call useEmulator() after instance has already been initialized.");const i=e._repoInternal;let o;if(i.repoInfo_.nodeAdmin)r.mockUserToken&&fatal('mockUserToken is not supported by the Admin SDK. For client access with mock users, please use the "firebase" package instead of "firebase-admin".'),o=new EmulatorTokenProvider(EmulatorTokenProvider.OWNER);else if(r.mockUserToken){const t="string"==typeof r.mockUserToken?r.mockUserToken:function createMockUserToken(e,t){if(e.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');const n=t||"demo-project",r=e.iat||0,i=e.sub||e.user_id;if(!i)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");const o=Object.assign({iss:`https://securetoken.google.com/${n}`,aud:n,iat:r,exp:r+3600,auth_time:r,sub:i,user_id:i,firebase:{sign_in_provider:"custom",identities:{}}},e);return [base64urlEncodeWithoutPadding(JSON.stringify({alg:"none",type:"JWT"})),base64urlEncodeWithoutPadding(JSON.stringify(o)),""].join(".")}(r.mockUserToken,e.app.options.projectId);o=new EmulatorTokenProvider(t);}!function repoManagerApplyEmulatorSettings(e,t,n,r){e.repoInfo_=new RepoInfo(`${t}:${n}`,!1,e.repoInfo_.namespace,e.repoInfo_.webSocketOnly,e.repoInfo_.nodeAdmin,e.repoInfo_.persistenceKey,e.repoInfo_.includeNamespaceInQueryParams,!0),r&&(e.authTokenProvider_=r);}(i,t,n,o);}function goOffline(e){(e=getModularInstance(e))._checkNotDeleted("goOffline"),repoInterrupt(e._repo);}function goOnline(e){(e=getModularInstance(e))._checkNotDeleted("goOnline"),function repoResume(e){e.persistentConnection_&&e.persistentConnection_.resume("repo_interrupt");}(e._repo);}function increment(e){return {".sv":{increment:e}}}class TransactionResult{constructor(e,t){this.committed=e,this.snapshot=t;}toJSON(){return {committed:this.committed,snapshot:this.snapshot.toJSON()}}}function runTransaction(e,t,n){var r;if(e=getModularInstance(e),validateWritablePath("Reference.transaction",e._path),".length"===e.key||".keys"===e.key)throw "Reference.transaction failed: "+e.key+" is a read-only object.";const i=null===(r=null==n?void 0:n.applyLocally)||void 0===r||r,o=new Deferred,s=onValue(e,(()=>{}));return function repoStartTransaction(e,t,n,r,i,o){repoLog(e,"transaction on "+t);const s={path:t,update:n,onComplete:r,status:null,order:f(),applyLocally:o,retryCount:0,unwatcher:i,abortReason:null,currentWriteId:null,currentInputSnapshot:null,currentOutputSnapshotRaw:null,currentOutputSnapshotResolved:null},a=repoGetLatestState(e,t,void 0);s.currentInputSnapshot=a;const l=s.update(a.val());if(void 0===l)s.unwatcher(),s.currentOutputSnapshotRaw=null,s.currentOutputSnapshotResolved=null,s.onComplete&&s.onComplete(null,!1,s.currentInputSnapshot);else {validateFirebaseData("transaction failed: Data returned ",l,s.path),s.status=0;const n=treeSubTree(e.transactionQueueTree_,t),r=treeGetValue(n)||[];let i;r.push(s),treeSetValue(n,r),"object"==typeof l&&null!==l&&contains(l,".priority")?(i=safeGet(l,".priority"),assert(isValidPriority(i),"Invalid priority returned by transaction. Priority must be a valid string, finite number, server value, or null.")):i=(syncTreeCalcCompleteEventCache(e.serverSyncTree_,t)||ChildrenNode.EMPTY_NODE).getPriority().val();const o=repoGenerateServerValues(e),h=nodeFromJSON(l,i),c=resolveDeferredValueSnapshot(h,a,o);s.currentOutputSnapshotRaw=h,s.currentOutputSnapshotResolved=c,s.currentWriteId=repoGetNextWriteId(e);const d=syncTreeApplyUserOverwrite(e.serverSyncTree_,t,c,s.currentWriteId,s.applyLocally);eventQueueRaiseEventsForChangedPath(e.eventQueue_,t,d),repoSendReadyTransactions(e,e.transactionQueueTree_);}}(e._repo,e._path,t,((t,n,r)=>{let i=null;t?o.reject(t):(i=new DataSnapshot(r,new ReferenceImpl(e._repo,e._path),x),o.resolve(new TransactionResult(n,i)));}),s,i),o.promise}PersistentConnection.prototype.simpleListen=function(e,t){this.sendRequest("q",{p:e},t);},PersistentConnection.prototype.echo=function(e,t){this.sendRequest("echo",{d:e},t);};!function registerDatabase(e){setSDKVersion(SDK_VERSION),_registerComponent(new Component("database",((e,{instanceIdentifier:t})=>repoManagerDatabaseFromApp(e.getProvider("app").getImmediate(),e.getProvider("auth-internal"),e.getProvider("app-check-internal"),t)),"PUBLIC").setMultipleInstances(!0)),registerVersion(d,"1.0.2",e),registerVersion(d,"1.0.2","esm2017");}();

  const config$1 = {
    apiKey:'AIzaSyBaKgNmCCTdFoE2YkU1B4a8AjnwwGFeBJ4',
    authDomain:'axcend-votemascot-fcced.firebaseapp.com',
    databaseURL:'https://axcend-votemascot-fcced-default-rtdb.firebaseio.com',
    projectId:'axcend-votemascot-fcced',
    storageBucket:'axcend-votemascot-fcced.storage.app',
    messagingSenderId:'2042810164',appId:'1:2042810164:web:8880abb1729053ca8a1f61'
  };
  const db = getDatabase(initializeApp(config$1));
  if (config$1.projectId === 'demo-woofia') connectDatabaseEmulator(db,'127.0.0.1',19141);
  function safeHTML(value) { return DOMPurify.sanitize(value,{USE_PROFILES:{html:true},FORBID_TAGS:['form','style','iframe','object','embed']}); }
  function escapeHTML(value) { return String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]); }
  const notice = document.createElement('div');
  notice.className = 'network-note';
  notice.setAttribute('role','status');
  notice.hidden = true;
  document.body.prepend(notice);
  const detail$1 = document.createElement('span');
  const retry = document.createElement('button');
  retry.type = 'button';
  retry.textContent = tr("Reintentar");
  notice.append(detail$1,retry);
  let connected$3 = false, configIssue = '', timer$1, firstTry;
  let roundUnavailable = false;
  function setNotice(message) {
    detail$1.textContent = message;
    notice.hidden = !message;
    roundUnavailable = Boolean(message);
    document.dispatchEvent(new Event('roundconnection'));
  }
  function reportConfig(issue='') {
    configIssue = issue;
    if (issue || connected$3) setNotice(issue);
  }
  function showOffline() {
    if (connected$3) return;
    const message = document.getElementById('grid')
      ? tr("Sin conexión con la ronda. Podés recorrer los campeones mientras se restablece.")
      : 'Sin conexión con la ronda. Revisá la conexión para usar el panel.';
    setNotice(configIssue || message);
  }
  function reconnect() {
    clearTimeout(firstTry);
    clearTimeout(timer$1);
    setNotice(tr("Reintentando la conexión con la ronda…"));
    // Puede no haber un segundo cambio a «desconectado» si la primera conexión falló.
    timer$1 = setTimeout(showOffline, 4000);
    goOffline(db);
    goOnline(db);
  }
  // Un único reintento si el primer transporte no respondió. Una conexión ya
  // establecida queda a cargo del SDK para no cortar operaciones en curso.
  firstTry = setTimeout(() => {
    if (!connected$3 && navigator.onLine !== false && !configIssue) reconnect();
  }, 6500);
  onValue(ref(db,'.info/connected'), snapshot => {
    connected$3 = snapshot.val() === true;
    clearTimeout(timer$1);
    if (connected$3) {
      clearTimeout(firstTry);
      setNotice(configIssue);
    } else {
      timer$1 = setTimeout(showOffline, 1800);
    }
  });
  retry.addEventListener('click', () => {
    if (configIssue && connected$3) { location.reload(); return; }
    reconnect();
  });

  // Efectos vectoriales exclusivos. Cada trayectoria usa coordenadas de un lienzo 240 × 180.
  // Las posiciones estáticas también componen la insignia cuando se reduce el movimiento.
  const stamp=(shape,x,y,size,angle=0)=>`<g transform="translate(${x} ${y}) rotate(${angle}) scale(${size})">${shape}</g>`;
  const particle=(type,shape,x,y,size,delay,angle=0)=>stamp(
    `<g class="${type}" style="--lag:-${delay}s">${shape}</g>`,x,y,size,angle
  );
  const star='<path d="M0-12Q1-1 10 0 1 1 0 12-1 1-10 0-1-1 0-12" fill="#fffbe2" stroke="currentColor" stroke-width=".7"/>';
  const glints=points=>points.map(p=>particle('fxStar',star,...p)).join('');
  const heart='<path fill="#ff4c86" stroke="#ffbddf" stroke-width="1.2" d="M0 9C-2 6-12 1-10-6Q-6-14 0-7Q7-14 10-6C12 1 2 6 0 9Z"/><path d="M-7-4Q-6-7-4-6" stroke="#fff" stroke-width="2"/>';
  const paw='<g fill="#ffcd61" stroke="#fff0af" stroke-width=".8"><path d="M-9 6Q0-10 9 6C13 14 4 12 0 11C-4 12-13 14-9 6Z"/><ellipse cx="-11" cy="-3" rx="3.1" ry="4.7" transform="rotate(-24 -11 -3)"/><ellipse cx="-4" cy="-9" rx="3.1" ry="4.6"/><ellipse cx="4" cy="-9" rx="3.1" ry="4.6"/><ellipse cx="11" cy="-3" rx="3.1" ry="4.7" transform="rotate(24 11 -3)"/></g>';
  const petal='<path d="M-9-6Q5-12 9 6Q-5 11-9-6" fill="#db2b65" stroke="#ff729c" stroke-width="1"/><path d="M-7-5Q3-5 8 5" stroke="#ffb6c9" stroke-width="1"/>';
  const drop='<path fill="#45baff" stroke="#d9f6ff" stroke-width="1.2" d="M0-12C-1-8-8 0-8 5A8 8 0 1 0 8 5C8 0 1-8 0-12"/><path d="M-4 2Q-6 6-2 9" stroke="white" stroke-width="2.6"/>';
  const pearl='<circle r="8" fill="#fdfaf1" stroke="#89deda" stroke-width="1.3"/><path d="M-6 2Q-1 7 5 0Q4 6 0 6Q-5 6-6 2" fill="#94cfdc"/><circle cx="-2.6" cy="-3" r="2" fill="white"/>';
  const shaft='<path d="M-41 0H6M-17-6L-12 0-17 6M-23-6L-18 0-23 6" stroke="#ffcc64" stroke-width="2.2"/><path d="M-6-7L12 0-6 7-2 0Z" fill="#fff2af" stroke="#ffbd40" stroke-width="1.3"/>';

  function heartbeat(){
   const outline='<path d="M120 162C105 151 26 104 41 58C51 22 91 24 120 52C149 24 189 22 199 58C214 104 135 151 120 162Z" stroke="#ff7aab" stroke-width="1.8"/>';
   return `<g class="fxPulse">${outline}</g><g class="fxPulse echo">${outline}</g>`+
    [[30,87,.85,1.2,-16],[62,116,.56,3,8],[52,49,.66,.6,20],[194,58,.75,1.9,18],[208,103,.97,3.5,10],[178,132,.64,2.3,-14]].map(p=>particle('fxHearts',heart,...p)).join('')+
    glints([[37,63,.72,1],[204,74,.84,.15],[70,137,.59,1.8]]);
  }
  function cupid(){
   const path='<path stroke="currentColor" stroke-width="1.35" d="M14 112Q35 82 81 40M159 140Q205 98 226 68"/>';
   return path+particle('fxArrow',shaft,47,74,.97,1.9,132)+particle('fxArrow',shaft,193,106,.97,3.8,132)+
    glints([[40,119,.83,.2],[72,37,.85,1.5],[177,131,.65,1.1],[206,65,1.07,2],[96,19,.63,1],[146,154,.56,.2]])+
    particle('fxJewel',heart,184,43,.65,1,-12)+particle('fxJewel',heart,58,131,.59,2,10);
  }
  function tracks(){
   return '<path stroke="#61eed4" opacity=".48" stroke-dasharray="1 6" stroke-width="2.6" d="M75 145Q-4 82 81 28M165 145Q244 82 159 28"/>'+
    [[62,129,.87,3.24,-39],[39,92,.72,2.7,-6],[61,54,.66,2.16,35],[175,128,.87,1.62,39],[201,89,.72,1.08,6],[177,51,.66,.54,-35]].map(p=>particle('fxStep',paw,...p)).join('')+
    glints([[28,64,.74,2.1],[207,119,.9,1],[119,24,.8,.22]]);
  }
  function sunrise(){
   const rays=Array.from({length:24},(_,i)=>`<path d="M117 53L120 ${i%2?10:1}L123 53Z" transform="rotate(${15*i} 120 90)" fill="${i%2?'#ffe988':'#fffbd2'}" opacity="${i%2?.45:.78}"/>`).join('');
   return `<g class="fxRays">${rays}</g>
 <g class="fxHalo"><ellipse cx="120" cy="21" rx="47" ry="10" stroke="#ffaf24" stroke-width="5"/><ellipse cx="120" cy="20" rx="47" ry="10" stroke="#fffee1" stroke-width="2"/>${stamp(star,162,16,.86)}</g>`+
   glints([[33,76,1,1.2],[52,119,.64,.8],[209,73,.9,.39],[184,129,.82,2],[69,37,.7,1.7],[176,41,.51,1.35]]);
  }
  function rain(){
   return [[45,61,.97,.6,9],[71,115,.76,1.75,-14],[32,105,.61,2.25,18],[193,49,.93,1.55,-8],[211,95,.65,.28,12],[174,121,.86,2.4,-15]].map(p=>particle('fxPetal',petal,...p)).join('')+
    particle('fxTear',drop,57,100,.72,1.2)+particle('fxTear',drop,190,96,.75,2.85)+
    '<ellipse class="fxRipple" cx="120" cy="162" rx="42" ry="6" stroke="#91deff" stroke-width="1.7"/>'+
    glints([[68,145,.52,.35],[179,137,.59,1.2],[196,72,.5,1.75]]);
  }
  function nacre(){
   const ribbons='<path stroke="#9bece4" stroke-width="1.6" d="M14 99Q4 76 40 60M206 119Q241 94 222 82"/><path stroke="#fff8e7" stroke-width="1.3" d="M16 107Q8 116 52 128M191 49Q223 51 228 65"/>';
   return ribbons+[[21,84,.9,.9],[44,118,.67,2.6],[55,45,.52,1.6],[190,49,.72,.5],[217,90,1,2],[198,125,.58,3.2]].map(p=>particle('fxPearl',pearl,...p)).join('')+
    glints([[27,111,.86,2],[209,62,.98,.4],[190,138,.68,1.5],[66,33,.66,.77]]);
  }

  const effects=new Map([
   ['boyfriend',['hearts',heartbeat]],['primera-vista',['cupid',cupid]],['good-boy',['paws',tracks]],
   ['elegido',['sun',sunrise]],['no-correspondido',['rain',rain]],['cumlicker',['nacre',nacre]]
  ]);
  function secretFrame(id,emblem){
   const effect=effects.get(id);
   if(!effect)return emblem;
   const [name,draw]=effect;
   return `<span class="secretArt" data-fx="${name}"><svg aria-hidden="true" focusable="false" viewBox="0 0 240 180">${draw()}</svg>${emblem}</span>`;
  }

  const certificateSize = 5;
  const certificateName = 'Certified CUMLicker';

  // El prefijo también permite nombres de ronda como "constructor". Firebase prohíbe el punto en las claves.
  const roundKey = token => 'r_' + encodeURIComponent(String(token)).replaceAll('.', '%2E');

  function book$1(state) {
    if (state?.certificacion) return state.certificacion;
    let previas = Object.values(state?.huellas || {}).filter(v=>v===true).length;
    const rondas = {};
    if (state?.acertado && state.ronda) {
      rondas[roundKey(state.ronda)] = true;
      // Una victoria temprana de V2.4 ya figura entre las huellas.
      if (!state.fallos && state.pistas <= 1 && previas) previas--;
    }
    return {previas,rondas};
  }

  function creditRound(state, token) {
    const previous = book$1(state);
    const key = roundKey(token);
    if (previous.rondas?.[key]) return previous;
    return {...previous,rondas:{...previous.rondas,[key]:true}};
  }

  // Materializa también el último acierto si lo escribió un cliente de la edición anterior.
  function certificateBook(state) {
    return state?.acertado && state.ronda ? creditRound(state,state.ronda) : book$1(state);
  }
  function certificateTotal(state) {
    const record=certificateBook(state);
    return record.previas + Object.keys(record.rondas || {}).length;
  }

  const art$1=Object.fromEntries(JSON.parse(document.getElementById('activityArt').textContent));
  const img=id=>`<img alt="" src="${art$1[id]}">`;
  const editPen='<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M4 16 17 3l4 4L8 20l-5 1zM14 6l4 4"/></svg>';
  const editLabel=local('Editar perfil','Edit profile','编辑资料');
  const camera='<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M2 7h5l2-3h6l2 3h5v13H2Z"/><circle cx="12" cy="13" r="4"/></svg>';
  const stackable=new Set(['primer-voto','voto-ganador','oraculo','triple-vision','rescatista','doble-intuicion','bendito-rng','cumlicker']);
  const stages$1=[
    [1,local('Original','Original','初始')],
    [5,local('Plata','Silver','白银')],
    [10,local('Oro','Gold','黄金')],
    [25,local('Amatista','Amethyst','紫晶')],
    [50,local('Diamante','Diamond','钻石')],
    [100,local('Prisma','Prism','棱彩')]
  ];
  // La escala es visual. La cantidad ganada y los puntos se calculan aparte.
  const certificateStages=[1,2,3,5,7,10].map((qty,i)=>[qty,stages$1[i][1]]);
  const levelsFor=r=>r.id==='cumlicker'?certificateStages:stages$1;
  const tier=r=>stackable.has(r.id)?levelsFor(r).findLastIndex(([n])=>r.qty>=n):-1;
  function medalPicture(r){
   const n=tier(r);
   const emblem=n<1?img(r.id):`<span class="evoArt" data-tier="${n}" aria-label="${stages$1[n][1]}" role="img"><i></i>${img(r.id)}<span class="orbit"></span>${n>=4?'<span class="orbit satellites"></span>':''}</span>`;
   return r.hidden&&r.qty>0?secretFrame(r.id,emblem):emblem;
  }
  function evolution(r){
   const active=tier(r);
   if(active<0)return '';
   const scale=levelsFor(r),next=scale[active+1],remaining=next?next[0]-r.qty:0;
   const hint=next?local('Te falta'+(remaining===1?' ':'n ')+remaining+' para '+next[1],remaining+' more for '+next[1],'还需 '+remaining+' 枚升至'+next[1]):local('Nivel máximo','Max level','已达最高等级');
   const track=scale.map(([n,label],i)=>`<div data-tier="${i}" class="${active>=i?'lit':''}" title="${label}"><i></i><small>×${n}</small></div>`).join('');
   let note='';
   if(r.id==='cumlicker'){
     const total=next&&next[0]*certificateSize;
     const text=next?local(next[1]+' se desbloquea al resolver '+total+' misterios en total.','Solve '+total+' mysteries in total to unlock '+next[1]+'.','累计解开 '+total+' 个谜题即可解锁'+next[1]+'。'):
       local('Seguirás ganando medallas y PA cada cinco misterios.','Keep earning medals and PA every five mysteries.','此后每解开五个谜题仍可获得勋章和积分。');
     note='<small class="sealGoal">'+text+'</small>';
   }
   return `<section class="evolution" data-tier="${active}"><div class="spread"><b>${local('Evolución','Evolution','勋章进阶')} · ${scale[active][1]}</b><small>${hint}</small></div><div class="gemTrack">${track}</div>${note}</section>`;
  }
  const visualNote=local('Las medallas de esta lista cambian de aspecto en ×5, ×10, ×25, ×50 y ×100. Conservan su rareza y sus PA.','The medals listed here change appearance at ×5, ×10, ×25, ×50 and ×100. Their rarity and PA value stay the same.','下列勋章在累计 5、10、25、50 和 100 枚时改变外观，稀有度和积分保持不变。');

  // Los títulos son identificadores del catálogo. Cada cliente los muestra en su idioma.
  const titles=[
   ['primer-voto',10,local('El madrugador','Early Bird','早起鸟')],
   ['oraculo',10,local('Profeta de AXN','AXN Prophet','AXN 预言家')],
   ['voto-ganador',10,local('Ojo de campeón','Champion’s Eye','冠军之眼')],
   ['rescatista',5,local('Guardián del clan','Clan Guardian','公会守护者')],
   ['triple-vision',3,local('Vidente estelar','Stargazer','观星者')],
   ['doble-intuicion',5,local('Sexto sentido','Sixth Sense','第六感')],
   ['bendito-rng',5,local('Favorito de los dados','Dice Darling','骰子宠儿')],
   ['clarividencia',1,local('El que todo lo ve','The All-Seeing','洞察万象')],
   ['miembro-ejemplar',1,local('Siempre presente','Always Here','全勤之星')],
   ['lealtad-absoluta',1,local('Alma del clan','Heart of the Clan','公会之魂')],
   ['veterano-axn',1,local('Vieja guardia','Old Guard','元老卫士')],
   ['dinastia',1,local('Soberano de AXN','AXN Sovereign','AXN 主宰')],
   ['good-boy',1,'Goodest Boy'],
   ['boyfriend',1,local('Material de novio','Boyfriend Material','理想男友')],
   ['no-correspondido',1,local('Corazón de cristal','Glass Heart','玻璃心')],
   ['primera-vista',1,local('Flechazo','Love Struck','一眼倾心')],
   ['elegido',1,local('Hijo del destino','Child of Fate','命运之子')],
   ['cumlicker',1,local('Lengua de oro','Golden Tongue','黄金之舌')]
  ];
  const none=local('Sin título','No title','不佩戴称号');
  const rookie=local('Recluta AXN','AXN Recruit','AXN 新人');
  const profileTitle=id=>id==='axn'?rookie:titles.find(t=>t[0]===id)?.[2]||'';
  const earnedMedal=(d,id,target)=>d.rows.find(r=>r.id===id&&r.qty>=target);
  function eligible(d,id){
   if(!id||id==='axn')return true;
   const target=titles.find(t=>t[0]===id);
   return !!target&&!!earnedMedal(d,id,target[1]);
  }
  const safePhoto=s=>typeof s==='string'&&s.length<=32768&&/^data:image\/(jpeg|webp);base64,[a-z0-9+/]+={0,2}$/i.test(s)?s:'';
  const initial=name=>escapeHTML(Array.from(name||'?')[0].toUpperCase());
  function face(photo,name){
   const src=safePhoto(photo);
   return src?`<img alt="" src="${src}">`:initial(name);
  }
  function renderIdentity(account,d){
   const p=account.profile||{},title=eligible(d,p.titulo)?profileTitle(p.titulo):'';
   const outer=document.getElementById('profileOpen'),avatar=document.getElementById('upAvatar'),label=document.getElementById('upTitle');
   if(outer.title!==editLabel)outer.title=editLabel;
   if(account.renderedPhoto!==p.foto||!avatar.querySelector('i')){
     avatar.innerHTML=face(p.foto,account.display)+'<i>'+camera+'</i>';
     account.renderedPhoto=p.foto;
   }
   if(label.textContent!==(title||editLabel))label.textContent=title||editLabel;
   return `<span class="badgeInitial">${face(p.foto,account.display)}</span><span>${title||editLabel}</span>${editPen}`;
  }
  function options(d){
   const result=[{id:'',title:none},{id:'axn',title:rookie,art:'pa',rule:local('Miembro del clan','Clan member','公会成员')}];
   for(const [id,target,title] of titles){
    const medal=earnedMedal(d,id,target);
    if(!medal)continue;
    result.push({id,title,art:id,hidden:medal.hidden,rule:medal.label+(target>1?' · ×'+target:'')});
   }
   return result;
  }
  const selectPhoto=local('Elegir imagen','Choose photo','选择图片');
  const removePhoto=local('Quitar imagen','Remove photo','移除图片');
  const adjust=local('Arrastrá o usá las flechas para encuadrar.','Drag or use the arrow keys to position.','拖动或用方向键调整位置。');
  const invalid=local('Usá una imagen JPG, PNG o WebP de hasta 12 MB.','Choose a JPG, PNG or WebP image up to 12 MB.','请使用不超过 12 MB 的 JPG、PNG 或 WebP 图片。');
  const moveError=local('No se pudo leer la imagen. Probá con otra.','Could not read this image. Try another one.','图片读取失败，请换一张。');
  const titleLabel=local('Títulos','Titles','称号');
  const privacy=local('La foto y el título se ven en la clasificación del clan. Se guarda solo el recorte.','Your photo and title appear in clan rankings. Only the crop is saved.','头像和称号将显示在公会排行榜上。仅保存裁剪后的图片。');
  const secretWarning=local('Al equiparlo, otros miembros podrán ver este título secreto.','Equipping this title makes it visible to other members.','佩戴后，其他成员将能看到这个隐藏称号。');
  const saveText=local('Guardar perfil','Save profile','保存资料');
  const available=local('Disponibles','Available','可用');
  function profileEditor(root,save){
   const dlg=document.createElement('dialog');
   dlg.id='customize';dlg.setAttribute('aria-labelledby','customTitle');
   root.append(dlg);
   let session=null;
   const q=s=>dlg.querySelector(s);
   function reset(){
     session?.source?.close();session=null;
     dlg.replaceChildren();document.body.classList.remove('profile-open');
   }
   dlg.addEventListener('close',()=>{if(!dlg.open)reset();});
   dlg.addEventListener('cancel',e=>{if(session?.saving)e.preventDefault();});
   const close=()=>{if(dlg.open)dlg.close();reset();};
   function open(a,d){
    if(dlg.open)return;
    const prev=a.profile||{};
    let list=[];
    const s=session={id:a.id,source:null,loading:0,saving:false,photo:safePhoto(prev.foto),selected:eligible(d,prev.titulo)?prev.titulo||'':'',x:0,y:0};
    const item=t=>`<button type="button" class="choice" data-title="${t.id}"><span class="pickIcon">${t.art?img(t.art):'—'}</span><span><b>${t.title}</b>${t.rule?'<small>'+escapeHTML(t.rule)+'</small>':''}</span><i aria-hidden="true"></i></button>`;
    dlg.innerHTML=`<div class="editTop"><h2 id="customTitle">${editLabel}</h2><button type="button" class="xEdit" aria-label="${local('Cerrar','Close','关闭')}">×</button></div>
   <div class="customGrid"><section class="portraitSide"><div class="portraitShow">
    <div class="portraitFrame"><div class="preview"></div><canvas width="224" height="224" tabindex="0" aria-label="${adjust}" hidden></canvas></div>
    <h3>${escapeHTML(a.display)}</h3><div id="wearing"></div>
   </div><div class="cropTools" hidden><label>${local('Zoom','Zoom','缩放')} <input type="range" min="1" max="3" step="0.02" value="1"></label><small>${adjust}</small></div>
   <input type="file" accept="image/jpeg,image/png,image/webp" hidden>
   <div class="photoActions"><button type="button" class="pickPhoto">${camera} ${selectPhoto}</button><button type="button" class="clearPhoto">${removePhoto}</button></div>
   <small class="format">JPG · PNG · WebP · 12 MB</small><small class="sharing">${privacy}</small><small class="secretWarning" hidden></small>
   </section><section class="titleSide"><div class="spread"><h3>${titleLabel}</h3><small class="titleCount"></small></div>
     <div class="choices"></div></section></div>
   <div class="editFoot"><span role="status"></span><button type="button" class="saveUser">${saveText}</button></div>`;
    const file=q('[type=file]'),zoom=q('[type=range]'),canvas=q('canvas'),ctx=canvas.getContext('2d'),saveButton=q('.saveUser');
    const status=txt=>q('[role=status]').textContent=txt;
    const select=id=>{
     const chosen=list.find(t=>t.id===id)||list[0];
     s.selected=chosen.id;
     for(const el of dlg.querySelectorAll('[data-title]'))el.setAttribute('aria-pressed',String(el.dataset.title===chosen.id));
     q('#wearing').textContent=chosen.title;
     const warning=q('.secretWarning');
     warning.hidden=!chosen.hidden;
     warning.textContent=chosen.hidden?secretWarning:'';
    };
    // Si cambia el progreso durante la edición, conservá la foto y la selección válida.
    s.refresh=data=>{
     const next=options(data);
     if(next.length===list.length&&next.every((t,i)=>t.id===list[i].id))return;
     const focused=root.activeElement?.dataset.title;
     list=next;
     q('.titleCount').textContent=available+' · '+list.filter(t=>t.id).length;
     q('.choices').innerHTML=list.map(item).join('');
     select(s.selected);
     if(focused!==undefined)(q('[data-title="'+focused+'"]')||q('.choice[aria-pressed=true]')).focus({preventScroll:true});
    };
    const draw=()=>{
     const src=s.source,n=canvas.width;
     canvas.hidden=q('.cropTools').hidden=!src;
     q('.preview').hidden=!!src;
     q('.clearPhoto').hidden=!src&&!s.photo;
     if(!src){q('.preview').innerHTML=face(s.photo,a.display);return}
     const scale=+zoom.value*n/Math.min(src.width,src.height),w=src.width*scale,h=src.height*scale;
     s.x=Math.max((n-w)/2,Math.min((w-n)/2,s.x));
     s.y=Math.max((n-h)/2,Math.min((h-n)/2,s.y));
     ctx.fillStyle='#1d2730';ctx.fillRect(0,0,n,n);ctx.imageSmoothingQuality='high';
     // Descartar también las esquinas que quedan fuera del marco de vista previa.
     ctx.save();ctx.beginPath();ctx.arc(n/2,n/2,n/2,0,Math.PI*2);ctx.clip();
     ctx.drawImage(src,(n-w)/2+s.x,(n-h)/2+s.y,w,h);
     ctx.restore();
    };
    const busy=pending=>{saveButton.disabled=pending;q('.clearPhoto').disabled=pending;};
    file.onchange=async()=>{
     const f=file.files[0];file.value='';if(!f)return;
     const task=++s.loading;
     status('');busy(false);
     if(!['image/jpeg','image/png','image/webp'].includes(f.type)||f.size>12*1024*1024){status(invalid);return}
     busy(true);
     try{
      const pic=await createImageBitmap(f,{imageOrientation:'from-image'});
      if(session!==s||s.loading!==task){pic.close();return}
      s.source?.close();s.source=pic;s.x=s.y=0;zoom.value=1;draw();
     }catch{if(session===s&&task===s.loading)status(moveError);}
     finally{if(session===s&&task===s.loading)busy(false);}
    };
    zoom.oninput=draw;
    let drag=null;
    canvas.onpointerdown=e=>{
     canvas.setPointerCapture(e.pointerId);
     drag={id:e.pointerId,x:e.clientX,y:e.clientY};
    };
    canvas.onpointermove=e=>{
     if(drag?.id!==e.pointerId)return;
     const k=canvas.width/canvas.clientWidth;
     s.x+=k*(e.clientX-drag.x);s.y+=k*(e.clientY-drag.y);
     drag.x=e.clientX;drag.y=e.clientY;draw();
    };
    canvas.onlostpointercapture=()=>{drag=null;};
    canvas.onkeydown=e=>{
     const dir={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[e.key];
     if(dir){e.preventDefault();s.x+=4*dir[0];s.y+=4*dir[1];draw();}
    };
    q('.xEdit').onclick=()=>{if(!s.saving)close();};
    q('.pickPhoto').onclick=()=>file.click();
    q('.clearPhoto').onclick=()=>{s.source?.close();s.source=null;s.photo='';status('');draw();};
    q('.choices').onclick=e=>{
     const button=e.target.closest('button');
     if(button&&!button.disabled&&!s.saving)select(button.dataset.title);
    };
    saveButton.onclick=async()=>{
     if(s.saving)return;
     let photo=s.photo;
     if(s.source){
      photo='';
      for(const quality of [.9,.8,.65,.48,.32]){
       photo=safePhoto(canvas.toDataURL('image/webp',quality))||safePhoto(canvas.toDataURL('image/jpeg',quality));
       if(photo)break;
      }
      if(!photo){status(moveError);return}
     }
     busy(true);s.saving=true;q('.customGrid').inert=true;
     status(local('Guardando…','Saving…','正在保存…'));
     try{
      await save(a,s.selected,photo,prev);
      if(session===s)close();
     }catch(e){
      if(session!==s)return;
      status(e.userMessage||local('No se pudo guardar. Revisá la conexión y volvé a intentar.','Could not save. Check your connection and try again.','保存失败，请检查网络后重试。'));
      s.saving=false;q('.customGrid').inert=false;busy(false);
     }
    };
    s.refresh(d);draw();dlg.showModal();dlg.scrollTop=0;document.body.classList.add('profile-open');
   }
   return {open,close,refresh:d=>session?.refresh(d)};
  }

  const normalized = value => value.toLowerCase().trim().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/\s+/g,'_').replace(/[^a-z0-9_-]/g,'');
  const roundId = cfg => cfg.reset_token || 'inicial';

  // Coordenadas porcentuales sobre el retrato 4:5 encuadrado desde arriba.
  const clues = {
    "Akaoni Atsushi": [[70, 13, "Mechones verde menta."], [44, 35, "Cejas negras sobre ojos rojizos."], [84, 43, "Una oreja puntiaguda de piel roja."]],
    "Baade": [[43, 14, "Un aro metálico sobre fondo dorado."], [52, 68, "Un cigarrillo asoma de la boca."], [75, 51, "Pelaje gris bajo el casco."]],
    "Capt. Locke": [[37, 10, "Una insignia dorada."], [65, 31, "Un ojo amarillo bajo la visera."], [44, 60, "Un hocico ancho de tono marfil."]],
    "Choi Yuhee": [[45, 13, "Un mechón cobrizo."], [62, 33, "Un ojo celeste."], [45, 55, "Una sonrisa rodeada de pelo crema."]],
    "Choi Yuhyun": [[45, 11, "Líneas rojas y doradas en el sombrero."], [80, 61, "Una hilera de cuentas oscuras."], [48, 45, "Marcas oscuras sobre pelaje canela."]],
    "Code B": [[49, 86, "Una bufanda color vino."], [39, 45, "Un ojo rojo enmarcado en negro."], [47, 60, "Un hocico beige bajo el pelo oscuro."]],
    "Code K": [[71, 24, "Una oreja redonda y rosada."], [42, 43, "Anteojos finos de marco circular."], [55, 66, "Pelaje claro alrededor de la boca."]],
    "Croc Nile": [[63, 14, "Un casco de tono magenta."], [52, 88, "Una cadena dorada de eslabones gruesos."], [74, 48, "Escamas azules alrededor del ojo."]],
    "Dallawan": [[40, 15, "Una visera de borde amarillo."], [49, 44, "Un hocico oscuro y ancho."], [77, 33, "Un ojo turquesa bajo la visera."]],
    "Fogue": [[57, 16, "Un flequillo marrón oscuro."], [61, 43, "Un ojo turquesa junto al pelo naranja."], [50, 69, "Un hocico de pelaje crema."]],
    "Guala": [[29, 19, "Una pieza curva con borde violeta."], [47, 58, "Una nariz ovalada y oscura."], [77, 43, "Una mejilla azul clara con una marca rosada."]],
    "Hakui": [[32, 21, "Franjas blancas y amarillas."], [45, 48, "Un iris violeta junto a una marca naranja."], [54, 63, "Un colmillo junto a la lengua rosada."]],
    "Kagekuni": [[44, 16, "Un sombrero con banda oscura y adornos dorados."], [27, 54, "Una cadenita cae junto al hocico."], [56, 68, "Pelaje marrón alrededor de la boca."]],
    "Kantos": [[68, 10, "Un pequeño cuerno amarillo."], [44, 34, "Ojos de distinto color."], [72, 46, "Una marca naranja sobre una mejilla blanca."]],
    "Kumoyama": [[42, 19, "Rojo y negro en el tocado."], [53, 42, "Una franja oscura atraviesa el rostro."], [49, 66, "Pelaje claro debajo del hocico."]],
    "Leo von Narcis": [[40, 85, "Un lazo azul."], [72, 19, "Una oreja clara entre mechones largos."], [52, 45, "Una sonrisa con un ojo entrecerrado."]],
    "Mikeroo": [[72, 11, "Una cresta verde."], [42, 47, "Una cicatriz cruza la mejilla."], [38, 59, "Un colmillo claro junto al hocico."]],
    "Model AZ": [[48, 26, "Una diadema clara con detalles turquesa."], [41, 48, "Dos luces celestes hacen de ojos."], [48, 57, "Una boca dibujada con luz azul."]],
    "Orem": [[66, 12, "Una insignia dorada sobre la visera."], [53, 32, "Un ojo azul bajo el ala de la gorra."], [70, 87, "Una corbata roja."]],
    "Owlbert": [[49, 17, "Plumas violetas entre marcas amarillas."], [37, 41, "Un aro dorado rodea un ojo azul."], [50, 54, "Un pico pequeño y oscuro."]],
    "Paul the Bear": [[45, 14, "Una gorra blanca con una insignia."], [43, 36, "Una nariz negra sobre pelo blanco."], [55, 47, "Una lengua rosada en una sonrisa."]],
    "Shibahiko": [[40, 12, "Un mechón rojo erguido."], [38, 36, "Un iris verde en el pelo claro."], [20, 53, "Una marca negra corta en la mejilla."]],
    "Spunk": [[48, 12, "Un flequillo negro con mechas rojas."], [67, 17, "Un cuerno oscuro sobre la frente."], [47, 54, "Una sonrisa de dientes afilados."]],
    "Sylas": [[48, 20, "Una boina ladeada de color gris."], [61, 41, "Una franja clara bordea el ojo."], [27, 59, "Una nariz oscura en un hocico largo."]],
    "Tayangsuyi": [[80, 10, "Un mechón naranja entre pelo gris oscuro."], [58, 43, "Una marca naranja rodea el ojo."], [64, 63, "Una sonrisa de dientes puntiagudos."]],
    "Tyrantino": [[48, 18, "Una punta facetada sobre la frente."], [83, 24, "Un cuerno oscuro y curvado."], [51, 47, "Un hocico azul con dos colmillos pequeños."]],
    "Yorick": [[56, 12, "Cabello oscuro recogido arriba."], [82, 41, "Una oreja verde puntiaguda."], [39, 55, "Un colmillo claro sobresale de la sonrisa."]],
    "Aldun": [[47, 14, "Una banda azul sobre el pelo cobrizo."], [16, 35, "Un adorno con detalles verdes junto a la sien."], [54, 46, "Una sonrisa pequeña sobre piel morena."]],
    "Baiel": [[32, 18, "Un mechón turquesa con puntas claras."], [42, 38, "Un iris amarillo."], [45, 75, "Un pequeño mechón blanco bajo el mentón."]],
    "Beernox": [[49, 16, "Una franja oscura en el casco cobrizo."], [55, 31, "Dos luces rojas se asoman por una ranura."], [38, 92, "Una pajarita violeta."]],
    "Boss Ren": [[48, 34, "Anteojos rectangulares de cristales oscuros."], [44, 50, "Un bigote blanco y ancho."], [51, 66, "Una barba corta y blanca."]],
    "Byun Woogyu": [[40, 12, "Cabello corto de tonos violeta y azul."], [31, 37, "Un iris violeta junto a un ojo guiñado."], [49, 56, "Un colmillo asoma en la sonrisa."]],
    "Covetous Wolf": [[46, 30, "Una ceja negra de trazo grueso."], [50, 57, "Una barba de contornos rectos."], [44, 84, "Un collar de cuentas amarillas."]],
    "Croklein": [[52, 16, "Una cinta roja con bordes claros."], [68, 35, "Un ojo amarillo bajo una placa verde."], [45, 55, "Escamas verdes sobre una mandíbula clara."]],
    "Damian": [[36, 17, "Antiparras oscuras en la frente."], [50, 87, "Una bufanda azul."], [69, 43, "Un ojo anaranjado."]],
    "Divine Blessing Suichong": [[51, 18, "Un cuerno negro entre mechones cobrizos."], [71, 40, "Marcas oscuras en torno a un ojo dorado."], [49, 57, "Colmillos grandes junto a la boca."]],
    "Duncan Charles": [[53, 13, "Un mechón naranja sobre pelo oscuro."], [53, 38, "Anteojos de sol con montura metálica."], [72, 54, "Un cigarrillo en la comisura."]],
    "Famido": [[48, 14, "Un casco amarillo con placas metálicas."], [55, 41, "Un ojo ámbar rodeado de pelo gris."], [47, 65, "Una sonrisa que deja ver los colmillos."]],
    "Gandope": [[47, 19, "Un triángulo verde en el casco."], [83, 20, "Una pieza roja en un lateral del casco."], [39, 42, "Un ojo amarillo junto al flequillo."]],
    "Golden Ryder": [[56, 15, "Cabello rubio de puntas marcadas."], [47, 39, "Antiparras de cristal teñido."], [63, 61, "Una sonrisa sobre piel morena."]],
    "Haniya": [[50, 14, "Pelo rubio corto con mechones ondulados."], [47, 42, "Anteojos angostos con montura clara."], [50, 68, "Un mentón de líneas rectas."]],
    "Hellhound Anuberus": [[51, 14, "Una pieza dorada en el centro de la frente."], [29, 37, "Marcas doradas alrededor del ojo."], [48, 57, "Un hocico largo y negro."]],
    "Invisible Man": [[27, 18, "Un auricular circular con luces azules."], [63, 36, "Una visera azul oscura cubre la cara."], [48, 81, "Un aro turquesa alrededor del cuello."]],
    "Izuminosuke": [[17, 19, "Una oreja redonda de borde gris."], [50, 34, "Una nariz negra entre ojos claros."], [50, 59, "Un mentón oscuro bajo el hocico."]],
    "Jeffery": [[43, 14, "Pelo rubio peinado a un lado."], [71, 37, "Una marca rosada debajo de un ojo claro."], [60, 65, "Un micrófono llega hasta la boca."]],
    "Jet Black": [[56, 14, "Cabello negro con un mechón rojo."], [47, 40, "Un ojo rojo bajo una ceja oscura."], [38, 82, "Una tira de tela ribeteada de amarillo."]],
    "Ju Chenhan": [[54, 13, "Cabello corto de tono granate."], [47, 36, "Anteojos grandes de marco negro."], [54, 58, "Una barba corta de tono castaño."]],
    "Khafka": [[60, 12, "Líneas turquesa siguen el contorno de la cabeza."], [78, 38, "Un aro pequeño en la oreja."], [42, 68, "Una barba turquesa."]],
    "Kyrian": [[47, 13, "Pelo muy corto y claro."], [45, 37, "Un ojo azul bajo una ceja oscura."], [55, 78, "Un cuello alto con adornos dorados."]],
    "Lin Yuzhan": [[52, 24, "Una cinta ancha de color amarillo."], [48, 44, "Ojos oscuros bajo la cinta."], [53, 79, "Una bufanda de dos tonos."]],
    "Meng": [[53, 14, "Cabello claro peinado hacia atrás."], [42, 39, "Un iris violeta claro."], [78, 49, "Un aro en la oreja."]],
    "Mengkui": [[73, 13, "Un cuerno curvo sobre el cabello claro."], [39, 37, "Un mechón largo oculta uno de los ojos."], [80, 58, "Un auricular redondo a la altura del hocico."]],
    "Mountain Lord Lee Taeho": [[45, 30, "Franjas negras sobre el pelaje naranja."], [44, 55, "Una nariz ancha de tono rojizo."], [51, 89, "Un collar dorado junto a la tela naranja."]],
    "Moyru": [[49, 19, "Manchas negras en la frente clara."], [36, 39, "Un ojo verde con borde oscuro."], [46, 58, "Puntos oscuros en el hocico blanco."]],
    "Muwatakha": [[56, 15, "Cabello rojo corto."], [39, 52, "Una raya azul atraviesa la mejilla."], [54, 43, "Una marca blanca sobre la nariz."]],
    "Otherworld Blade Mumei": [[45, 13, "El ala de un sombrero de tonos tierra."], [38, 38, "Un ojo verde junto al pelo violeta."], [50, 56, "Un hocico claro con puntos negros."]],
    "Oyamada Mataya": [[49, 17, "Placas oscuras con anillos naranjas."], [60, 41, "Un iris verde bajo la placa frontal."], [53, 57, "Una nariz rojiza rodeada de pelo blanco."]],
    "Paddy": [[45, 12, "Pelo castaño levantado hacia un lado."], [82, 35, "Un auricular con una línea clara."], [57, 67, "Un micrófono bordea el mentón."]],
    "Paper Bag Man": [[50, 20, "Una superficie de papel color avellana."], [36, 41, "Una abertura negra de borde recto."], [79, 60, "Un pliegue diagonal en la bolsa."]],
    "Racles": [[77, 18, "Una oreja triangular de interior claro."], [50, 38, "Una ceja blanca sobre un ojo azul."], [52, 56, "Una sonrisa sobre el pelaje rojo."]],
    "Ricano": [[35, 27, "Un iris celeste sobre una zona amarilla."], [30, 52, "Almohadillas rosadas en una pata levantada."], [73, 46, "Pelaje claro bordeado de naranja."]],
    "Rutenix": [[79, 16, "Una oreja alta de interior claro."], [45, 42, "Un hocico pequeño entre mejillas claras."], [59, 81, "Una capucha clara bajo la chaqueta."]],
    "Saeng": [[57, 21, "Anteojos rojos apoyados sobre la frente."], [50, 42, "Una nariz negra y ancha."], [52, 61, "Un colmillo sobre el pelaje blanco."]],
    "Shin Rirang": [[47, 19, "Un flequillo blanco con reflejos celestes."], [61, 37, "Un iris turquesa bajo una ceja clara."], [36, 56, "Una nariz oscura de forma triangular."]],
    "Souran": [[47, 18, "Una melena de mechones dorados."], [59, 42, "Un ojo verde en una zona de pelo oscuro."], [70, 60, "Un colmillo blanco junto al hocico."]],
    "Tamamaru": [[45, 15, "Un mechón corto de color miel."], [66, 37, "Un ojo dorado rodeado de pelo claro."], [52, 58, "Una boca abierta con dientes pequeños."]],
    "Thug Ed": [[52, 23, "Un flequillo magenta cubre parte de la frente."], [44, 40, "Un ojo bajo el flequillo largo."], [53, 80, "Una cadena amarilla en el cuello."]],
    "Wang": [[53, 18, "Una gorra oscura sobre una banda roja."], [53, 39, "Una mirada clara bajo la visera."], [56, 59, "Un hocico color crema entre pelo violeta."]],
    "Watanabe Hitoha": [[48, 20, "Un sombrero oscuro con una banda trenzada."], [65, 45, "Un ojo naranja rodeado de rayas oscuras."], [29, 61, "Un pico color ocre."]],
    "Water loving Paul": [[49, 16, "Antiparras celestes sobre la frente."], [46, 40, "Una nariz negra entre pelo blanco."], [62, 87, "Una guirnalda con flores de colores."]],
    "Wave Charger Dallawan": [[45, 21, "Antiparras oscuras con reflejos azulados."], [66, 42, "Un iris turquesa en el pelaje marrón."], [68, 77, "Una prenda naranja con una hebilla metálica."]],
    "Xuying": [[32, 17, "Un largo mechón oscuro con una franja clara."], [69, 47, "Un cristal redondo junto al hocico."], [49, 86, "Una cadena dorada en el cuello."]],
    "Ya Namhyun": [[49, 18, "Un flequillo negro cae hacia los ojos."], [48, 38, "Anteojos negros de marco grueso."], [52, 58, "Una mascarilla oscura cubre la boca."]],
    "Yan Jiming": [[46, 15, "Una cresta de pelo azul con una franja rosa."], [66, 38, "Un ojo claro debajo de una ceja oscura."], [52, 72, "Un pequeño mechón rosa en el mentón."]],
    "Ying Hugeeu": [[50, 15, "Pelo corto y oscuro peinado hacia arriba."], [46, 38, "Un iris celeste bajo una ceja gruesa."], [47, 82, "Una tira azul ancha cruza el hombro."]],
    "Yugo": [[50, 28, "Cejas oscuras y anchas."], [40, 45, "Una línea bajo el ojo."], [47, 86, "Un collar de cuentas claras."]],
    "Zetto": [[51, 19, "Una placa naranja en forma de punta."], [54, 40, "Dos luces amarillas en la máscara."], [49, 60, "Un respirador con detalles amarillos."]],
    "Code XY": [[18, 18, "Una insignia dorada en la gorra."], [53, 35, "Un ojo celeste entre mechones violetas."], [27, 59, "Colmillos blancos bajo el hocico oscuro."]],
    "Crimson Moon Code B": [[29, 24, "Una estrella dorada sobre el antifaz."], [57, 42, "Un ojo rojo enmarcado en negro."], [88, 94, "Una rosa roja en la solapa."]],
    "Delacroy": [[19, 35, "Una oreja clara bajo una cresta dorada."], [57, 40, "Una ceja turquesa sobre un ojo dorado."], [81, 50, "Escamas turquesas sobre el hocico rojo."]],
    "Warmaster Hakui": [[48, 17, "Un mechón de pelo plateado."], [64, 35, "Un iris amarillo bajo una ceja gris."], [24, 89, "Una franja naranja cruza la tela verde."]],
  };

  // Muestras tomadas del encuadre superior 4:5. Cada gama aparece en varios retratos.
  const samples = {
    "Akaoni Atsushi": [50, 83, "sombra"],
    "Aldun": [50, 65, "calido"],
    "Baade": [50, 71, "sombra"],
    "Baiel": [50, 88, "luz"],
    "Beernox": [31, 88, "sombra"],
    "Boss Ren": [40, 88, "gris"],
    "Byun Woogyu": [69, 77, "calido"],
    "Capt. Locke": [50, 88, "frio"],
    "Choi Yuhee": [69, 88, "luz"],
    "Choi Yuhyun": [31, 88, "calido"],
    "Code B": [31, 71, "sombra"],
    "Code K": [50, 77, "calido"],
    "Covetous Wolf": [50, 77, "calido"],
    "Croc Nile": [50, 77, "calido"],
    "Croklein": [40, 77, "calido"],
    "Dallawan": [69, 88, "calido"],
    "Damian": [69, 83, "frio"],
    "Divine Blessing Suichong": [40, 83, "luz"],
    "Duncan Charles": [31, 71, "gris"],
    "Famido": [69, 88, "calido"],
    "Fogue": [50, 65, "luz"],
    "Gandope": [50, 65, "luz"],
    "Golden Ryder": [50, 65, "calido"],
    "Guala": [50, 77, "luz"],
    "Hakui": [50, 77, "gris"],
    "Haniya": [69, 83, "calido"],
    "Hellhound Anuberus": [50, 71, "sombra"],
    "Invisible Man": [60, 77, "gris"],
    "Izuminosuke": [50, 77, "calido"],
    "Jeffery": [40, 77, "calido"],
    "Jet Black": [50, 65, "calido"],
    "Ju Chenhan": [50, 65, "calido"],
    "Kagekuni": [40, 77, "sombra"],
    "Kantos": [50, 65, "luz"],
    "Khafka": [60, 77, "calido"],
    "Kumoyama": [50, 65, "luz"],
    "Kyrian": [40, 65, "calido"],
    "Leo von Narcis": [50, 83, "frio"],
    "Lin Yuzhan": [31, 77, "frio"],
    "Meng": [60, 83, "sombra"],
    "Mengkui": [50, 88, "gris"],
    "Mikeroo": [40, 83, "calido"],
    "Model AZ": [50, 65, "sombra"],
    "Mountain Lord Lee Taeho": [40, 88, "sombra"],
    "Moyru": [60, 77, "luz"],
    "Muwatakha": [50, 83, "calido"],
    "Orem": [60, 71, "calido"],
    "Otherworld Blade Mumei": [31, 83, "sombra"],
    "Owlbert": [69, 65, "gris"],
    "Oyamada Mataya": [50, 71, "luz"],
    "Paddy": [31, 77, "calido"],
    "Paper Bag Man": [40, 65, "calido"],
    "Paul the Bear": [31, 83, "luz"],
    "Racles": [50, 77, "sombra"],
    "Ricano": [31, 83, "frio"],
    "Rutenix": [50, 65, "luz"],
    "Saeng": [31, 71, "sombra"],
    "Shibahiko": [31, 65, "luz"],
    "Shin Rirang": [50, 71, "gris"],
    "Souran": [50, 83, "calido"],
    "Spunk": [50, 65, "luz"],
    "Sylas": [31, 83, "sombra"],
    "Tamamaru": [69, 88, "frio"],
    "Tayangsuyi": [40, 77, "sombra"],
    "Thug Ed": [60, 77, "calido"],
    "Tyrantino": [50, 65, "luz"],
    "Wang": [40, 77, "frio"],
    "Watanabe Hitoha": [60, 77, "luz"],
    "Water loving Paul": [50, 65, "luz"],
    "Wave Charger Dallawan": [69, 88, "calido"],
    "Xuying": [40, 71, "calido"],
    "Ya Namhyun": [50, 65, "sombra"],
    "Yan Jiming": [50, 65, "calido"],
    "Ying Hugeeu": [50, 71, "calido"],
    "Yorick": [40, 83, "frio"],
    "Yugo": [50, 77, "calido"],
    "Zetto": [50, 71, "gris"],
    "Code XY": [49, 87, "frio"],
    "Crimson Moon Code B": [45, 85, "calido"],
    "Delacroy": [40, 75, "luz"],
    "Warmaster Hakui": [55, 79, "calido"],
  };

  // El orden habitual reserva la primera señal de la edición original para el final.
  // En estos retratos, otro de los tres detalles resulta más distintivo.
  const finalDetail = {
    'Akaoni Atsushi':2,'Baade':1,'Choi Yuhee':2,'Code K':1,'Croc Nile':2,'Guala':2,
    'Kantos':0,'Model AZ':2,'Owlbert':2,'Spunk':1,'Tayangsuyi':2,'Yorick':2,
    'Beernox':1,'Boss Ren':2,'Covetous Wolf':1,'Damian':1,'Duncan Charles':2,
    'Haniya':1,'Invisible Man':1,'Jeffery':2,'Ju Chenhan':1,'Khafka':2,
    'Mengkui':2,'Oyamada Mataya':0,'Paddy':2,'Paper Bag Man':2,'Ricano':1,
    'Watanabe Hitoha':2,'Water loving Paul':2,'Xuying':1,'Ya Namhyun':2,'Zetto':2
  };
  const pigmentOf = name => samples[name][2];
  // Radios en píxeles del vidrio 400 × 500. La segunda y la tercera pasada comparten enfoque.
  const passStyles = [
    {blur:26,length:46,thickness:26},
    {blur:13,length:72,thickness:42},
    {blur:13,length:86,thickness:54},
    {blur:7,length:105,thickness:65},
    {blur:3,length:125,thickness:78}
  ];
  const openingPasses=passStyles.length;
  const sweepBands=5;
  const glassIsClean=count=>count>=openingPasses+sweepBands;
  const passLabel=count=>count+(count===1?tr(" pasada"):tr(" pasadas"));

  // Las pasadas son horizontales. Priorizamos bandas que aún estén tapadas.
  function uncovered(choices,opened) {
    const distance=([x,y])=>Math.min(...opened.map(([a,b])=>((x-a)*.6)**2+((y-b)*1.4)**2));
    return choices.reduce((best,c)=>distance(c)>distance(best)?c:best);
  }
  function stages(name, edition=2) {
    const original=clues[name];
    if (!original) return [];
    const [x,y]=samples[name];
    const last=finalDetail[name] ?? 0;
    const middle=last===1?2:1;
    const opening=edition===1 ? original.slice() : [[x,y],original[middle],original[last]];
    const spare=original[3-middle-last];
    const fourth=uncovered([spare,[35,56],[66,56],[42,72],[63,75]],opening);
    const fifth=uncovered([[50,36],[38,30],[62,41],[48,48],[55,54]],opening.concat([fourth]));
    return [...opening,fourth,fifth];
  }

  const extraLines = [
    tr("Uff… rico~. Se te nota el entusiasmo, eh."),
    tr("Unff… sí que te gusta lamer. Y no lo digo por el helado~"),
    tr("Sabés que hay otros lados que también se pueden lamer… para practicar, obvio~"),
    tr("¿Y si mezclamos saliva? Es por ciencia, no por vicio~"),
    tr("Eres insaciable… Te otorgo el logro ‘Boyfriend’ con CUM~ y beca para seguir practicando de rodillas… digo, en el podio.")
  ];
  const fullyRevealed = play => Boolean(play.acertado) || glassIsClean(play.pistas || 0);

  function reserveLimit(config) {
    const limit=config?.sombra_max_lenguetazos;
    return Number.isSafeInteger(limit) && limit>0 ? limit : 1;
  }

  function dailyAmount(config) {
    const amount=config?.sombra_lenguetazos_diarios;
    return Number.isSafeInteger(amount) && amount>0 ? amount : 1;
  }

  function bonusLicks(state) {
    const amount=state?.lamidas_admin;
    return Number.isSafeInteger(amount) && amount>0 ? amount : 0;
  }

  function dailyReserve(state, day, limit, amount=1) {
    const saved=state?.reserva;
    let last=saved?.dia || '';
    let balance=Math.min(limit, Math.max(0,Number.isSafeInteger(saved?.saldo)?saved.saldo:0));
    const spent=state?.ultimoLenguetazo || '';
    // Reconcilia un gasto hecho con la versión anterior, incluso en otra pestaña.
    if (spent && spent>(saved?.gasto || '')) {
      if (spent>last && balance<limit) balance++;
      balance=Math.max(0,balance-1);
      if (spent>last) last=spent;
    }
    // Una visita acredita un solo día, aunque hayan pasado varias fechas.
    if (day>last) {
      last=day;
      balance=Math.min(limit,balance+amount);
    }
    return {dia:last,saldo:balance,gasto:spent};
  }

  function sameReserve(saved,next) {
    return saved?.dia===next.dia && saved.saldo===next.saldo && saved.gasto===next.gasto;
  }

  const names$1 = Object.keys(clues).sort();
  // Las rondas anteriores conservan su respuesta y sus sospechosos originales.
  const additions = new Set(['Code XY','Crimson Moon Code B','Delacroy','Warmaster Hakui']);
  const previousNames = names$1.filter(name => !additions.has(name));
  const catalogFor = cfg => cfg?.sombra?.catalogo === 81 ? names$1 : previousNames;
  const dayFormat = new Intl.DateTimeFormat('sv-SE',{timeZone:'America/Argentina/Buenos_Aires',year:'numeric',month:'2-digit',day:'2-digit'});
  const clanDay = time => dayFormat.format(time);

  function hash(text) {
    let h = 2166136261;
    for (const ch of text) h = Math.imul(h ^ ch.charCodeAt(0),16777619);
    return h >>> 0;
  }
  function subject(cfg) {
    const token = String(roundId(cfg));
    const saved = cfg.sombra;
    if (saved?.ronda === token && names$1.includes(saved.nombre)) return saved.nombre;
    const candidates = previousNames.filter(name => name !== saved?.nombre);
    return candidates[hash(token) % candidates.length];
  }

  // Parte de los señuelos comparte detalles descritos en los retratos.
  const stopWords = new Set('sobre entre debajo junto borde bordes tono tonos clara claro oscuro oscura con una bajo para hacia alrededor color'.split(' '));
  const traits = new Map(names$1.map(n=>[n,new Set(clues[n].flatMap(clue =>
    clue[2].toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').split(/[^a-z]+/).filter(w=>w.length>3 && !stopWords.has(w))))]));
  function editionOf(cfg) {
    return cfg?.sombra?.edicion === 2 && cfg.sombra.ronda === String(roundId(cfg)) ? 2 : 1;
  }
  // Una cuenta que ya recibió tres finalistas en V2.6 conserva esa selección.
  function finalistAt(play,edition) {
    return edition===2 && (play.finalistasDesde===3 || (!play.finalistasDesde && play.pistas>=3)) ? 3 : openingPasses;
  }
  function suspects(token, answer, edition=2, revealed=0, threshold=openingPasses, catalog=names$1) {
    const all = catalog.filter(n=>n!==answer).map(name=>({
      name, order:hash(token+'|'+name),
      matches:[...traits.get(name)].filter(t=>traits.get(answer).has(t)).length
    })).sort((a,b)=>a.order-b.order);
    if (edition === 2) {
      const ranked = all.slice().sort((a,b)=>b.matches-a.matches || a.order-b.order);
      const similar = ranked.filter(candidate=>pigmentOf(candidate.name)===pigmentOf(answer));
      const finalists = similar.slice(0,2);
      const decoys = revealed >= threshold ? finalists : [
        ...similar.slice(0,5),
        ...ranked.filter(candidate=>pigmentOf(candidate.name)!==pigmentOf(answer)).slice(0,6)
      ];
      return [answer,...decoys.map(c=>c.name)].sort((a,b)=>a.localeCompare(b,'es'));
    }
    const near = all.slice().sort((a,b)=>b.matches-a.matches).slice(0,6).map(i=>i.name);
    if (revealed>=threshold) return [answer,...near.slice(0,2)].sort((a,b)=>a.localeCompare(b,'es'));
    return [answer,...near,...all.filter(i=>!near.includes(i.name)).slice(0,5).map(i=>i.name)].sort((a,b)=>a.localeCompare(b,'es'));
  }
  function shadowClosed(cfg, time) {
    return Boolean(cfg && (cfg.ganador_final || cfg.ganador_rescate || (cfg.fin_votacion > 0 && time >= cfg.fin_votacion)));
  }
  function personalCase(state, token) {
    return state?.ronda === token ? state : {ronda:token,pistas:0,fallos:0,acertado:false,descartados:{},extras:0};
  }
  function act(state, token, answer, day, action, selection, edition=2, limit=1, catalog=names$1, amount=1) {
    const play = personalCase(state,token);
    if (play.acertado && action!=='lick') throw Error(tr("Ya resolviste este misterio."));
    const reserve=dailyReserve(state,day,limit,amount);
    const threshold=finalistAt(play,edition);
    const next = {...state,...play,finalistasDesde:threshold,reserva:reserve,certificacion:certificateBook(state)};
    if (action === 'lick') {
      const bonus=bonusLicks(state);
      if (reserve.dia>day || (!reserve.saldo && !bonus)) throw Error(tr("Ya usaste tu reserva. Volvé mañana."));
      const spent = {...next,ultimoLenguetazo:day,reserva:{dia:day,saldo:Math.max(0,reserve.saldo-1),gasto:day}};
      if (!reserve.saldo) spent.lamidas_admin=bonus-1;
      if (!fullyRevealed(play)) return {...spent,pistas:play.pistas+1};
      const extras=(play.extras || 0)+1;
      if (extras>extraLines.length) throw Error(tr("Ya completaste las pasadas extra de esta ronda."));
      spent.extras=extras;
      if (extras===extraLines.length) spent.boyfriend=true;
      return spent;
    }
    if (action !== 'guess' || !suspects(token,answer,edition,play.pistas,threshold,catalog).includes(selection)) throw Error(tr("Elegí un personaje de la lista."));
    if (state?.ultimoFallo >= day) throw Error(tr("Mañana podés volver a responder."));
    const identity=normalized(selection);
    if (play.descartados?.[identity]) throw Error(tr("Ya descartaste a ese personaje en esta ronda."));
    if (selection === answer) {
      if (!play.fallos && play.pistas <= 1) next.huellas = {...state?.huellas,[normalized(answer)]:true};
      return {...next,acertado:true,certificacion:creditRound(next,token)};
    }
    return {...next,fallos:play.fallos+1,ultimoFallo:day,descartados:{...play.descartados,[identity]:true}};
  }

  // Núcleo de actividad. Todas las escrituras de este módulo se preparan dentro

  // Premios de cierre: h = Oráculo, s = Triple visión, g = Voto ganador, r = Rescatista.
  const rates={v:15,p:10,m:5,d:10,f:10,h:10,s:15,g:10,r:10,c:20,doble:5,rng:10};
  const oneTime={clarividencia:30,'miembro-ejemplar':30,'lealtad-absoluta':75,'veterano-axn':30,dinastia:100,
    'primera-vista':30,'good-boy':35,elegido:40,'no-correspondido':20};
  const visionSize=3;
  const levels=[1,2,4,6,8,10];
  const perSeason=8;
  const points$1=n=>levels.reduce((total,rate,i)=>total+rate*Math.max(0,Math.min(n-5*i,i===5?Infinity:5)),0);
  const nextRate=n=>levels[Math.min(5,Math.floor(n/5))];
  const count=n=>Number.isSafeInteger(n)&&n>0?n:0;
  const bestStreak=stats=>Math.max(count(stats?.streak_maximo),count(stats?.streak_actual));
  // El récord antiguo certifica una cantidad mínima. Puede solaparse con las medallas guardadas.
  const visionMedals=(stored,stats)=>Math.max(count(stored),Math.floor(bestStreak(stats)/visionSize));
  const score=row=>Object.entries(rates).reduce((sum,[key,rate])=>sum+count(row?.[key])*rate,0);
  const bookKey=token=>'r_'+encodeURIComponent(String(token)).replaceAll('.','%2E');
  const read=async(db,path)=>(await get(ref(db,path))).val();
  const current=id=>'actividad/actual/'+id;
  const personal=id=>'actividad/personal/'+id+'/';
  const sequence='actividad/secuencia';
  const dayGap=(a,b)=>Math.round((Date.parse(a)-Date.parse(b))/86400000);

  // Los hitos se calculan con el historial confirmado. Reabrir un cierre también corrige estos totales.
  function milestones(personal,stats,seasons){
    const days=count(personal.asistencia?.record);
    const played=seasons.reduce((n,s)=>n+s.played,0);
    const cups=seasons.filter(s=>s.won).length;
    return {clarividencia:bestStreak(stats),'miembro-ejemplar':days,'lealtad-absoluta':days,'veterano-axn':played,dinastia:cups};
  }
  const goals={clarividencia:6,'miembro-ejemplar':30,'lealtad-absoluta':100,'veterano-axn':25,dinastia:3};

  function attendance(old,today){
    if(old?.dia>=today)return null;
    const actual=dayGap(today,old?.dia)===1?count(old.actual)+1:1;
    return {dia:today,actual,record:Math.max(actual,count(old?.record))};
  }
  function activeDays(old,today){
    return old && dayGap(today,old.dia)<=1 ? count(old.actual):0;
  }
  // Cuenta un día una sola vez. Las rondas cerradas permiten conservar la serie
  // con una visita, pero siete visitas sin ninguna jornada activa no dan el logro.
  function completedDay(old,today,active){
    // La ronda puede abrirse después de una visita sin actividades ese mismo día.
    if(old?.dia===today&&active&&old.activa!==today)return {...old,activa:today};
    if(old?.dia>=today)return null;
    const consecutive=dayGap(today,old?.dia)===1;
    const total=consecutive?count(old.total)+1:1;
    const last=active?today:consecutive?old.activa||'':'';
    return {dia:today,total,activa:last};
  }
  async function dailyChallenge(db,edits,id,row,cfg,today,active){
    const code=bookKey(roundId(cfg)),base=personal(id);
    if(active){
      if(!row.p||(!row.d&&row.juegoDia!==today))return;
      // Un rescate transferido en un reinicio parcial ya ocupa el voto.
      if(!row.v&&!await read(db,'rescatadores/'+id))return;
    }
    const [old,earned]=await Promise.all([read(db,base+'jornadas'),read(db,base+'goodBoy')]);
    if(earned)return;
    const next=completedDay(old,today,active);
    if(!next)return;
    edits[base+'jornadas']=next;
    if(active&&row.v&&row.baseDias===undefined)edits[current(id)]={...row,baseDias:old||false};
    if(next.total>=7&&next.activa&&dayGap(today,next.activa)<7)edits[base+'goodBoy']=code;
  }
  async function markVisit(db,id,today,time=Date.now()){
    const path=personal(id)+'asistencia';
    const [hasPin,old,cfg,existing]=await Promise.all([read(db,'usuarios/'+id+'/pin_hash'),read(db,path),read(db,'config'),read(db,current(id))]);
    const next=hasPin&&attendance(old,today);
    if(!next||!cfg||cfg.mantenimiento)return null;
    const edits={[path]:next};
    const row=existing?.t===String(roundId(cfg))?existing:{};
    await dailyChallenge(db,edits,id,row,cfg,today,!shadowClosed(cfg,time));
    return edits;
  }
  const bump=(edits,user,key,n=1)=>{edits[personal(user)+key]=increment(n);};
  async function serial(db,edits){
    edits[sequence]=count(edits[sequence]??await read(db,sequence))+1;
    return edits[sequence];
  }
  // Un registro por jugador y ronda. No se guardan aquí elecciones ni respuestas.
  async function stage(db,edits,id,name,token,keys,cfg,day){
    const path=current(id);
    const old=await read(db,path);
    const row=String(old?.t)===String(token)?{...old}:{t:String(token),nombre:name||id};
    let changed=false;
    for(const k of keys){
      if(!k||row[k])continue;
      row[k]=1;
      if(['v','p','m','d'].includes(k))bump(edits,id,k);
      changed=true;
    }
    if(keys.includes('m')&&day&&row.juegoDia!==day){
      row.juegoDia=day;
      edits[path]=row;
    }
    if(changed){
      row.orden=await serial(db,edits);
      if(keys.includes('v'))row.antesVoto=old?.t===String(token)?old.orden||0:0;
      if(!keys.includes('v')||keys.includes('p'))row.otraAccion=row.orden;
      edits[path]=row;
    }
    if(cfg&&day){
      if(row.v&&row.d&&(keys.includes('v')||keys.includes('d'))){
        const vote=edits['votantes/'+id]||await read(db,'votantes/'+id);
        const key=personal(id)+'flechazo';
        if((vote?.personaje??vote)===subject(cfg)&&!await read(db,key))edits[key]=bookKey(token);
      }
      await dailyChallenge(db,edits,id,row,cfg,day,true);
    }
    return edits;
  }
  function stageMystery(db,edits,id,account,token,next,cfg,day){
    const cert=state=>Math.floor(certificateTotal(state)/certificateSize);
    const old=account.sombra;
    const play=String(old?.ronda)===String(token)?old:null;
    // No volver a puntuar un misterio ya completado con una edición anterior.
    if(play?.acertado)return edits;
    return stage(db,edits,id,account.nombreOriginal,token,['m',next.acertado&&'d',cert(next)>cert(old)&&'c'],cfg,day);
  }
  async function finishActivity(db,edits,token,winner,method,date){
    const code=bookKey(token), path='actividad/historial/'+code;
    const [exists,pending,prior,choices,rescues]=await Promise.all([read(db,path),read(db,'actividad/actual'),read(db,'actividad/cierres'),
      read(db,'votantes'),method==='rescate'?read(db,'rescatadores'):null]);
    if(exists)return;
    const entries=new Map();
    for(const [id,row] of Object.entries(pending||{})){
      if(String(row?.t)===String(token))entries.set(id,{...row});
    }
    // El último rescate puede cerrar la votación en la misma escritura.
    const supports=new Map(Object.entries(rescues||{}));
    for(const [p,value] of Object.entries(edits)){
      if(p.startsWith('actividad/actual/'))entries.set(p.split('/')[2],{...value});
      if(p.startsWith('rescatadores/'))supports.set(p.split('/')[1],value);
    }
    const bonuses=new Map();
    function reward(id,name,key){
      if(!entries.has(id))entries.set(id,{nombre:name||id});
      const row=entries.get(id);
      row[key]=1;
      if(!bonuses.has(id))bonuses.set(id,{});
      bonuses.get(id)[key]=true;
      if(key!=='h'&&key!=='s')bump(edits,id,key);
    }
    for(const [p,pred] of Object.entries(edits)){
      if(!p.startsWith('predicciones/')||!pred?.acertada)continue;
      const id=p.split('/')[1];
      reward(id,pred.nombreOriginal,'h');
      if((count(pred.rachaAntes)+1)%visionSize===0){
        const path=personal(id)+'s';
        const prior=visionMedals(await read(db,path),{streak_maximo:pred.maxAntes,streak_actual:pred.rachaAntes});
        reward(id,pred.nombreOriginal,'s');
        edits[path]=prior+1;
      }
    }
    // El voto normal y la predicción son independientes. En un empate cuenta el resultado de los dados.
    if(method==='votos'||method==='rng'){
      for(const [id,vote] of Object.entries(choices||{})){
        if((vote?.personaje??vote)!==winner)continue;
        reward(id,vote.nombreOriginal,'g');
        if(entries.get(id).h)reward(id,vote.nombreOriginal,'doble');
        if(method==='rng')reward(id,vote.nombreOriginal,'rng');
      }
    }
    for(const [id,support] of supports){
      if((support?.personaje??support)!==winner||support?.paGanado)continue;
      reward(id,support?.nombreOriginal,'r');
      if(typeof support==='object')edits['rescatadores/'+id]={...support,paGanado:code};
      else edits['rescatadores/'+id]={personaje:winner,nombreOriginal:id,paGanado:code};
    }
    // En un mismo cierre, los bonos mantienen el orden de participación.
    if(bonuses.size){
      let order=count(edits[sequence]??await read(db,sequence));
      for(const id of [...bonuses.keys()].sort((a,b)=>count(entries.get(a).orden)-count(entries.get(b).orden)||a.localeCompare(b))){
        entries.get(id).orden=++order;
      }
      edits[sequence]=order;
    }
    // Las crónicas cuentan predicciones, aciertos y misterios sin guardar las elecciones.
    const jugadores=Object.fromEntries([...entries].filter(([,r])=>score(r)>0).map(([id,r])=>[id,{
      nombre:r.nombre||id,pa:score(r),orden:r.orden||0,p:r.p||r.h?1:0,h:r.h?1:0,d:r.d?1:0
    }]));
    if(!Object.keys(jugadores).length)return;
    // Estos premios son personales. El historial de temporada solo recibe PA y orden.
    await Promise.all(Object.entries(choices||{}).map(async([id,vote])=>{
      const choice=vote?.personaje??vote;
      if(typeof choice!=='string'||!choice)return;
      const base=personal(id),row=entries.get(id);
      const profile=await read(db,base.slice(0,-1))||{};
      const b=bonuses.get(id)||{};
      if(row?.f&&row.d&&b.doble&&!profile.elegido){
        edits[base+'elegido']=code;
        b.elegido=true;
      }
      if(!profile.desamor){
        const key='k_'+normalized(choice),anterior=count(profile.intentos?.[key]);
        const next=choice===winner?0:anterior+1;
        if(next!==anterior){
          edits[base+'intentos/'+key]=next||null;
          b.intento={key,anterior};
          if(next>=5){
            edits[base+'desamor']=code;
            b.desamor=true;
          }
        }
      }
      if(Object.keys(b).length)bonuses.set(id,b);
    }));
    const n=count(prior)+1;
    edits[path]={n,fecha:date,jugadores,version:2};
    edits['actividad/cierres']=n;
    edits['actividad/premios']={ronda:code,usuarios:Object.fromEntries(bonuses)};
  }

  function standings(rounds){
    const byUser=new Map();
    for(const r of rounds){
      for(const [id,player] of Object.entries(r.jugadores||{})){
        if(!count(player?.pa))continue;
        const item=byUser.get(id)||{id,points:0,played:0};
        item.name=String(player.nombre||id);item.points+=player.pa;item.played++;
        item.lastRound=r.n;item.order=count(player.orden);
        byUser.set(id,item);
      }
    }
    return [...byUser.values()].sort((a,b)=>b.points-a.points||b.played-a.played||a.lastRound-b.lastRound||a.order-b.order||a.id.localeCompare(b.id));
  }
  function seasonList(history,token,open,user,pending){
    const rows=Object.entries(history||{}).filter(([,r])=>count(r.n)).sort(([,a],[,b])=>a.n-b.n);
    const parts=[];
    for(let j=0;j<rows.length;j+=perSeason)parts.push(rows.slice(j,j+perSeason).map(([key,r])=>({...r,key})));
    const finalized=Object.hasOwn(history||{},bookKey(token));
    if((open&&!finalized)&&rows.length%perSeason===0)parts.push([]);
    return parts.map((rounds,i)=>{
      const board=standings(rounds),place=board.findIndex(x=>x.id===user)+1;
      const me=board[place-1],closed=rounds.length===perSeason;
      const provisional=!closed&&!finalized&&pending?.t===String(token)?score(pending):0;
      return {id:i+1,board,place,closed,rounds,won:closed&&place===1,played:me?.played||0,confirmed:me?.points||0,provisional,
        points:rounds.map(r=>count(r.jugadores?.[user]?.pa))};
    }).reverse();
  }

  const roster = ['Akaoni Atsushi', 'Aldun', 'Baade', 'Baiel', 'Beernox', 'Byun Woogyu', 'Capt Locke', 'Choi Yuhee', 'Choi Yuhyun', 'Code B', 'Code K', 'Croc Nile', 'Dallawan', 'Damian', 'Fogue', 'Gandope', 'Guala', 'Hakui', 'Jeffery', 'Ju Chenhan', 'Kagekuni', 'Kantos', 'Khafka', 'Kumoyama', 'Kyrian', 'Leo von Narcis', 'Meng', 'Mikeroo', 'Model AZ', 'Muwatakha', 'Orem', 'Owlbert', 'Paddy', 'Paul the Bear', 'Racles', 'Shibahiko', 'Spunk', 'Sylas', 'Tayangsuyi', 'Thug Ed', 'Tyrantino', 'Ya Namhyun', 'Yan Jiming', 'Yorick', 'Yugo'];
  const val = async (db, path) => (await get(ref(db,path))).val();
  const inCd = (cd, time) => cd?.activo && cd.hasta > time;
  const closed$1 = (cfg,time) => cfg.ganador_final || cfg.ganador_rescate || (cfg.fin_votacion > 0 && cfg.fin_votacion <= time);
  const sum = values => Object.values(values).reduce((n,x) => n + Number(x || 0),0);
  let offset = 0, connected$2 = false;
  const now = () => Date.now() + offset;
  function watchTime(db) { onValue(ref(db,'.info/connected'), s => { connected$2 = s.val() === true; }); return onValue(ref(db,'.info/serverTimeOffset'), snap => { offset = snap.val() || 0; }); }

  // Orden de llegada compartido entre pestañas y dispositivos. Cada conexión sólo
  // retira su propio turno si se desconecta, incluso mientras espera al anterior.
  // El SDK cancela transacciones locales superpuestas cuando otro update toca la cola.
  let localTurn = Promise.resolve();
  function roundWrite(db, prepare) {
    const result = localTurn.then(() => takeTurn(db,prepare));
    localTurn = result.catch(() => {});
    return result;
  }
  async function takeTurn(db, prepare) {
    if (!navigator.onLine || !connected$2) throw Error(tr("Sin conexión con la ronda. Volvé a intentar."));
    const queue = ref(db,'turnos_ronda');
    const entry = push(queue);
    const key = entry.key;
    const disconnect = onDisconnect(entry);
    const cleanups = [];
    let committed = false;
    let lost = false;
    try {
      await disconnect.remove();
      const turn = await runTransaction(queue, current => {
        if (!connected$2) return;
        const order = Object.values(current || {});
        return {...current,[key]:Math.max(0,...order) + 1};
      }, {applyLocally:false});
      if (!turn.committed) throw Error(tr("Se interrumpió la conexión al solicitar turno."));
      await new Promise((resolve,reject) => {
        const timer = setTimeout(() => reject(Error(tr("La ronda está ocupada. Volvé a intentar."))),15000);
        cleanups.push(() => clearTimeout(timer));
        cleanups.push(onValue(ref(db,'.info/connected'), s => {
          if (!s.val()) { lost = true; reject(Error(tr("Se interrumpió la conexión."))); }
        },reject));
        cleanups.push(onValue(queue, s => {
          const positions = s.val() || {};
          if (Object.hasOwn(positions,key) && positions[key] === Math.min(...Object.values(positions))) resolve();
        },reject));
      });
      const changes = await prepare();
      if (!changes) return false;
      if (lost || !navigator.onLine) throw Error(tr("Se interrumpió la conexión. Revisá el estado de la ronda."));
      await update(ref(db), {...changes,['turnos_ronda/'+key]:null});
      committed = true;
      return true;
    } finally {
      cleanups.forEach(stop => stop());
      if (!committed) await remove(entry).catch(() => {});
      await disconnect.cancel().catch(() => {});
    }
  }

  function audit(db, tipo, subtipo, mensaje, detalles={}) {
    return {['logs/'+push(ref(db,'logs')).key]:{tipo,subtipo,mensaje,detalles,fecha:now()}};
  }

  function rollTie(names, random=Math.random) {
    const rondas = [];
    let candidates = [...names];
    while (candidates.length > 1) {
      const tiradas = Object.fromEntries(candidates.map(name => [name,1+Math.floor(random()*6)]));
      rondas.push({ronda:rondas.length+1,candidatos:candidates,tiradas});
      const high = Math.max(...Object.values(tiradas));
      candidates = candidates.filter(name => tiradas[name] === high);
    }
    return {rondas,ganador:candidates[0],empate:names,fecha:now(),totalRondas:rondas.length};
  }

  async function finish(db,cfg,nombre,metodo,votos,rescates,existing=false,extra={}) {
    const token = roundId(cfg);
    const date = now();
    const changes = {...extra,'config/predicciones_resueltas_token':token};
    if (!existing) {
      changes['config/'+(metodo === 'rescate' ? 'ganador_rescate' : 'ganador_final')] = nombre;
      changes['config/ganador_metodo'] = metodo;
      changes['config/fin_votacion'] = cfg.fin_votacion > 0 && cfg.fin_votacion <= date ? cfg.fin_votacion : date;
      changes['config/rng_trigger_at'] = 0;
      if (cfg.auto_cd_activo) changes['cooldowns/'+nombre] = {activo:true,desde:date,hasta:date+(cfg.cd_dias || 60)*86400000,motivo:'Auto-CD al ganar por '+metodo};
    }
    const hist = 'historial/'+token+'_'+nombre;
    if (!(await val(db,hist))) changes[hist] = {ganador:nombre,metodo,fecha:date,votos:votos[nombre] || 0,votosFinales:votos,rescatesFinales:rescates,totalMiembros:cfg.total_miembros || 41,participantes:sum(votos)+sum(rescates)};
    const predictions = await val(db,'predicciones') || {};
    // El rescate que alcanza el umbral puede traer una predicción en esta misma operación.
    for(const [path,pred] of Object.entries(extra)){
      if(path.startsWith('predicciones/'))predictions[path.split('/')[1]]=pred;
    }
    for (const [user,p] of Object.entries(predictions)) {
      if (p.resetToken !== token || p.resuelta) continue;
      const stats = await val(db,'stats_usuarios/'+user) || {};
      const right = p.personaje === nombre;
      const streak = right ? count(stats.streak_actual)+1 : 0;
      const previousBest=bestStreak(stats);
      changes['predicciones/'+user] = {...p,resuelta:true,acertada:right,rachaAntes:count(stats.streak_actual),maxAntes:previousBest};
      changes['stats_usuarios/'+user+'/streak_actual'] = streak;
      changes['stats_usuarios/'+user+'/streak_maximo'] = Math.max(streak,previousBest);
      if (right) changes['stats_usuarios/'+user+'/predicciones_acertadas'] = increment(1);
    }
    if(!existing) await finishActivity(db,changes,token,nombre,metodo,date);
    return {...changes,...audit(db,metodo === 'rng' ? 'rng':'admin','resultado','Ganador por '+metodo+': '+nombre,{ganador:nombre,metodo,resetToken:token})};
  }

  async function participate(db, kind, name, user, display, voterId, token, withOracle=false) {
    if (!roster.includes(name) || !user || !['voto','rescate','prediccion'].includes(kind)) throw Error(tr("Elección inválida."));
    await roundWrite(db,async () => {
      const [cfg,account,normal,rescue,cd] = await Promise.all(['config','usuarios/'+user,'votantes/'+user,'rescatadores/'+user,'cooldowns/'+name].map(p=>val(db,p)));
      if (!cfg || roundId(cfg) !== token || closed$1(cfg,now()) || cfg.mantenimiento) throw Error(tr("La ronda cambió o ya está cerrada."));
      if (!account?.pin_hash) throw Error(tr("Ingresá con tu nombre y PIN."));
      const record = {personaje:name,nombreOriginal:display,fecha:now(),voterId};
      const logFor = action=>audit(db,action==='prediccion'?'admin':action,action,display+' · '+action+' · '+name,{username:user,personaje:name});
      const changes={};
      if (kind === 'prediccion'||withOracle) {
        const prev = await val(db,'predicciones/'+user);
        if (prev?.resetToken===token&&kind!=='prediccion') throw Error(local(
          'Ya tenés una predicción. Confirmá de nuevo solo tu voto.',
          'You already have a prediction. Confirm your vote again on its own.',
          '你已提交预测，请重新确认本次投票。'));
        if (prev?.resetToken === token) throw Error(tr("Ya registraste una predicción en esta ronda."));
        Object.assign(changes,logFor('prediccion'));
        changes['predicciones/'+user]={...record,resetToken:token};
        changes['stats_usuarios/'+user+'/predicciones_totales']=increment(1);
        if(kind==='prediccion')return stage(db,changes,user,account.nombreOriginal,token,['p'],cfg,clanDay(record.fecha));
      }
      if (normal || rescue) throw Error(tr("Ya usaste tu voto en esta ronda."));
      const saving = kind === 'rescate';
      if (Boolean(inCd(cd,now())) !== saving) throw Error(tr("El estado del campeón cambió. Revisá la sala de rescate."));
      Object.assign(changes,logFor(kind));
      changes[(saving?'rescatadores/':'votantes/')+user]=record;
      changes[(saving?'rescates/':'votos/')+name]=increment(1);
      if (!saving && cfg.primer_votante?.resetToken !== token) {
        changes['config/primer_votante'] = {username:user,usernameOriginal:display,fecha:now(),resetToken:token};
        changes['stats_usuarios/'+user+'/primer_voto_ronda'] = increment(1);
      }
      await stage(db,changes,user,account.nombreOriginal,token,['v',withOracle&&'p',changes['config/primer_votante']&&'f'],cfg,clanDay(record.fecha));
      if (saving) {
        changes['stats_usuarios/'+user+'/rescates_emitidos'] = increment(1);
        const rescates = await val(db,'rescates') || {};
        rescates[name] = (rescates[name] || 0)+1;
        if (rescates[name] >= Math.ceil((cfg.total_miembros || 41)/2)) return finish(db,cfg,name,'rescate',await val(db,'votos') || {},rescates,false,changes);
      }
      return changes;
    });
  }

  function settle(db, mode, expected) {
    return roundWrite(db,async () => {
      const cfg = await val(db,'config') || {};
      const time = now();
      if (roundId(cfg) !== expected || (mode !== 'close' && !closed$1(cfg,time))) return;
      const winner = cfg.ganador_rescate || cfg.ganador_final;
      if (winner && cfg.predicciones_resueltas_token === expected && await val(db,'historial/'+expected+'_'+winner)) return;
      const [votes,cd,rescues] = await Promise.all(['votos','cooldowns','rescates'].map(async p=>await val(db,p) || {}));
      if (winner) return finish(db,cfg,winner,cfg.ganador_rescate ? 'rescate':cfg.ganador_metodo || 'votos',votes,rescues,true);
      const ranked = roster.filter(n => votes[n] > 0 && !inCd(cd[n],time)).sort((a,b)=>votes[b]-votes[a]);
      const tied = ranked.filter(n=>votes[n] === votes[ranked[0]]);
      if (!tied.length) return mode === 'close' ? {'config/fin_votacion':time,...audit(db,'admin','cerrar_votacion','Ronda cerrada sin votos')} : null;
      if (tied.length === 1) return finish(db,cfg,tied[0],'votos',votes,rescues);
      if (mode !== 'force' && !cfg.rng_trigger_at) return {'config/fin_votacion':cfg.fin_votacion > 0 && cfg.fin_votacion <= time ? cfg.fin_votacion:time,'config/rng_trigger_at':time+60000,...audit(db,'rng','programado','Desempate programado en un minuto')};
      if (mode !== 'force' && cfg.rng_trigger_at > time) return;
      const roll = rollTie(tied);
      roll.votosMax = votes[tied[0]];
      return {...await finish(db,cfg,roll.ganador,'rng',votes,rescues),'config/rng_resultado':roll};
    });
  }

  const glyphs=[
  'M0 131Q0 0 134 0H226Q360 0 360 131V469Q360 600 226 600H134Q0 600 0 469Z M129 151V449Q129 485 166 485H194Q231 485 231 449V151Q231 115 194 115H166Q129 115 129 151Z',
  'M9 103L153 0H267V478H355V600H12V478H125V168L9 240Z',
  'M4 179V117Q4 0 126 0H236Q355 0 355 117V195Q355 255 303 312L133 477H358V600H0V467Q0 430 40 391L208 217Q224 200 224 173V145Q224 115 193 115H165Q136 115 136 146V179Z',
  'M3 0H352V112L216 246H243Q355 246 355 360V474Q355 600 228 600H125Q1 600 1 475V418H130V452Q130 484 161 484H194Q225 484 225 453V380Q225 349 193 349H85V243L218 116H3Z',
  'M131 0H266L112 365H185L215 212H316V365H366V480H316V600H184V480H0V353Z',
  'M14 0H348V117H135L130 232Q155 192 218 192H245Q357 192 357 316V477Q357 600 232 600H125Q1 600 1 476V413H130V452Q130 484 161 484H194Q226 484 226 452V334Q226 303 195 303H166Q137 303 133 336H4Z',
  'M1 144Q1 0 132 0H232Q355 0 355 122V162H228V147Q228 114 198 114H164Q132 114 132 149V248Q158 214 209 214H244Q359 214 359 333V475Q359 600 232 600H129Q1 600 1 475Z M132 356V452Q132 485 166 485H194Q228 485 228 452V356Q228 323 194 323H166Q132 323 132 356Z',
  'M0 0H360V117L176 600H32L225 123H0Z',
  'M12 120Q12 0 135 0H225Q348 0 348 120V185Q348 262 285 282Q360 302 360 385V478Q360 600 235 600H125Q0 600 0 478V385Q0 302 75 282Q12 262 12 185Z M136 143V196Q136 231 168 231H192Q224 231 224 196V143Q224 110 192 110H168Q136 110 136 143Z M130 370V453Q130 487 164 487H196Q230 487 230 453V370Q230 336 196 336H164Q130 336 130 370Z',
  'M359 456Q359 600 228 600H128Q5 600 5 478V438H132V453Q132 486 162 486H196Q228 486 228 451V352Q202 386 151 386H116Q1 386 1 267V125Q1 0 128 0H231Q359 0 359 125Z M228 244V148Q228 115 194 115H166Q132 115 132 148V244Q132 277 166 277H194Q228 277 228 244Z'
  ];
  function cupNumber(i){
   if(i>10)return '<svg viewBox="0 0 320 320" xmlns="http://www.w3.org/2000/svg"><text font-family="sans-serif" font-size="125" font-weight="900" stroke="#44124d" stroke-width="14" paint-order="stroke" fill="#ffdc68" text-anchor="end" x="308" y="300">'+Number(i)+'</text></svg>';
   const shape=i===10?'<path d="M0 88 117 0H217V600H77V179L0 230Z"/><path transform="translate(268 0)" d="'+glyphs[0]+'"/>':'<path d="'+glyphs[i]+'"/>';
   const layer=(w,c,x=0,y=0,fill=c)=>'<use href="#letters" transform="translate('+x+' '+y+')" stroke-width="'+w+'" stroke="'+c+'" fill="'+fill+'"/>';
   const bevel=(id,stops,dir='y')=>'<linearGradient id="'+id+'" x2="'+(dir==='x'?1:0)+'" y2="'+(dir==='x'?0:1)+'">'+stops.map(([pos,cl])=>'<stop offset="'+pos+'%" stop-color="#'+cl+'"/>').join('')+'</linearGradient>';
   return `<svg viewBox="0 0 1254 1254" xmlns="http://www.w3.org/2000/svg">
 <defs>
 ${bevel('front',[[0,'fffffe'],[25,'fffce0'],[47,'ffe589'],[48,'ffcf49'],[72,'ffac11'],[90,'ffe257'],[100,'fff6ae']])}
 ${bevel('gold',[[0,'ffed7c'],[14,'fffac6'],[28,'ffb833'],[46,'ffa114'],[62,'ffffc7'],[83,'ffd749'],[100,'fff19b']],'x')}
 ${bevel('extrude',[[0,'4c1188'],[32,'8a32eb'],[51,'371257'],[83,'9114cc'],[100,'320e69']])}
 ${bevel('amber',[[0,'b04300'],[21,'ffac00'],[57,'a74401'],[70,'e57700'],[100,'964003']])}
 <g id="letters">${shape}</g>
 <path id="star" d="M0 -74Q8 -9 60 0Q9 7 0 76Q-6 7 -60 0Q-7 -8 0 -74Z" stroke-linejoin="round"/>
 </defs>
 <g transform="${i===10?'translate(702 575) skewX(-6) scale(.806 .975)':'translate(839 532) skewX(-7) scale(1 1.045)'}" fill-rule="evenodd" stroke-linejoin="round" stroke-linecap="round">
 ${layer(87,'#21062a',-7,31)}${layer(87,'#260724')}${layer(71,'url(#extrude)',-6,26)}${layer(67,'#411165',-2,11)}
 ${layer(55,'#4d1055')}${layer(39,'url(#gold)')}${layer(27,'url(#amber)',0,5)}${layer(9,'#fffee0',0,-1,'url(#front)')}
 </g>
 <g fill="#fff" stroke="#ffd944"><use href="#star" transform="translate(${i===1?1084:i===10?1050:1098} ${i===10?561:520}) rotate(9)" stroke-width="5"/></g>
 </svg>`
  }

  // Nombres de https://sectionhunk.moe/char enlazados por ID con sus catálogos en, cn y tw.
  // La tercera columna, si difiere, es un alias de búsqueda en chino tradicional.
  // Los votos, el historial y las respuestas del misterio conservan la clave original.
  const names = [
    ["Akaoni Atsushi", "赤鬼淳史"],
    ["Aldun", "阿尔顿", "阿爾頓"],
    ["Baade", "巴德"],
    ["Baiel", "博耶"],
    ["Beernox", "彼亚诺斯", "彼亞諾斯"],
    ["Boss Ren", "任富言"],
    ["Byun Woogyu", "卞宇奎"],
    ["Capt. Locke", "卡‧拉特"],
    ["Choi Yuhee", "崔鼬熙"],
    ["Choi Yuhyun", "崔鼬玄"],
    ["Code B", "代号B", "代號B"],
    ["Code K", "代号K", "代號K"],
    ["Code XY", "代号XY", "代號XY"],
    ["Covetous Wolf", "贪狼", "貪狼"],
    ["Crimson Moon Code B", "赤月的代号B", "赤月的代號B"],
    ["Croc Nile", "冰九"],
    ["Croklein", "库克莱恩", "庫克萊恩"],
    ["Dallawan", "达拉万", "達拉萬"],
    ["Damian", "达米安", "達米安"],
    ["Delacroy", "多拉克罗亚", "多拉克羅亞"],
    ["Divine Blessing Suichong", "降祐之夕岁崇", "降祐之夕歲崇"],
    ["Duncan Charles", "邓肯‧查拉斯", "鄧肯‧查拉斯"],
    ["Famido", "法米多"],
    ["Fogue", "弗格"],
    ["Gandope", "甘德普"],
    ["Golden Ryder", "金鸣连驾", "金鳴連駕"],
    ["Guala", "谷勒塔"],
    ["Hakui", "白威"],
    ["Haniya", "哈尼耶"],
    ["Hellhound Anuberus", "冥界卫犬阿努比洛斯", "冥界衛犬阿努比洛斯"],
    ["Invisible Man", "透明人"],
    ["Izuminosuke", "泉之助"],
    ["Jeffery", "杰佛瑞", "傑佛瑞"],
    ["Jet Black", "喷射布莱克", "噴射布萊克"],
    ["Ju Chenhan", "居晨翰"],
    ["Kagekuni", "景国", "景國"],
    ["Kantos", "卡托斯"],
    ["Khafka", "卡夫卡"],
    ["Kumoyama", "云山", "雲山"],
    ["Kyrian", "奇里叶", "奇里葉"],
    ["Leo von Narcis", "里欧", "里歐"],
    ["Lin Yuzhan", "林煜崭", "林煜嶄"],
    ["Meng", "孟叔"],
    ["Mengkui", "蒙奎"],
    ["Mikeroo", "麦克", "麥克"],
    ["Model AZ", "AZ型智慧小管家"],
    ["Mountain Lord Lee Taeho", "五峰山君李泰虎"],
    ["Moyru", "莫伊鲁", "莫伊魯"],
    ["Muwatakha", "穆瓦塔卡"],
    ["Orem", "奥雷姆", "奧雷姆"],
    ["Otherworld Blade Mumei", "异世之刃无名", "異世之刃無名"],
    ["Owlbert", "威尔伯特", "威爾伯特"],
    ["Oyamada Mataya", "小山田又弥", "小山田又彌"],
    ["Paddy", "潘迪"],
    ["Paper Bag Man", "纸袋人", "紙袋人"],
    ["Paul the Bear", "波勒佩尔", "波勒佩爾"],
    ["Racles", "埃雷斯"],
    ["Ricano", "瑞卡诺", "瑞卡諾"],
    ["Rutenix", "鲁特尼希", "魯特尼希"],
    ["Saeng", "绚", "絢"],
    ["Shibahiko", "柴彦", "柴彥"],
    ["Shin Rirang", "申里狼"],
    ["Souran", "苍岚", "蒼嵐"],
    ["Spunk", "斯巴克"],
    ["Sylas", "赛拉斯", "賽拉斯"],
    ["Tamamaru", "玉丸"],
    ["Tayangsuyi", "答扬速亦", "答揚速亦"],
    ["Thug Ed", "炎八"],
    ["Tyrantino", "塔兰迪欧", "塔蘭迪歐"],
    ["Wang", "旺"],
    ["Warmaster Hakui", "银煌斗神白威", "銀煌鬥神白威"],
    ["Watanabe Hitoha", "渡边一羽", "渡邊一羽"],
    ["Water loving Paul", "欢水的波勒佩尔", "歡水的波勒佩爾"],
    ["Wave Charger Dallawan", "浪尖奔牛达拉万", "浪尖奔牛達拉萬"],
    ["Xuying", "旭影"],
    ["Ya Namhyun", "夜南贤", "夜南賢"],
    ["Yan Jiming", "阎纪明", "閻紀明"],
    ["Ying Hugeeu", "阿佑"],
    ["Yorick", "亚罗里克", "亞羅里克"],
    ["Yugo", "熊梧"],
    ["Zetto", "桀特"],
  ];

  // «Capt Locke» y «Capt. Locke» son dos claves históricas del mismo personaje.
  function fold(name) {
    return String(name).normalize('NFKD').toLowerCase().replace(/[\u0300-\u036f\s._:‧·-]/g,'');
  }
  const labels = new Map();
  const aliases = new Map();
  for (const [name, cn, tw] of names) {
    const key = fold(name);
    labels.set(key, cn);
    aliases.set(key, [key, fold(cn), ...(tw ? [fold(tw)] : [])]);
  }

  function championName(name) {
    return local(name, name, labels.get(fold(name)) || name);
  }

  function matchesChampion(name, query) {
    const text = fold(query);
    return Boolean(text && aliases.get(fold(name))?.some(alias => alias.includes(text)));
  }

  // Separar el título y el nombre en pantallas estrechas sin alterar el texto copiable.
  const breaks = new Map([
    ['AZ型智慧小管家', 3], ['银煌斗神白威', 4], ['冥界卫犬阿努比洛斯', 4],
    ['赤月的代号B', 3], ['降祐之夕岁崇', 4], ['五峰山君李泰虎', 4],
    ['异世之刃无名', 4], ['欢水的波勒佩尔', 3], ['浪尖奔牛达拉万', 4]
  ]);
  function paintChampionName(element, name) {
    const label = championName(name);
    if (element.textContent === label) return;
    const at = breaks.get(label);
    element.classList.toggle('split-name', Boolean(at));
    if (at) element.replaceChildren(label.slice(0, at), document.createElement('wbr'), label.slice(at));
    else element.textContent = label;
  }

  const heading=local('Crónicas de AXN','AXN Chronicles','AXN 纪事');
  const book='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 6q-5-4-10-2v15q5-2 10 2 5-4 10-2V4q-5-2-10 2v15M5 9l4 1m-4 3 4 1M15 10l4-1m-4 5 4-1"/></svg>';
  const season$1=n=>local('Temporada '+n,'Season '+n,'第 '+n+' 赛季');
  const journalLink=s=>`<button type="button" class="issue" data-go="chronicle-${s.id}">${book}<b>${heading}</b><span>${season$1(s.id)} ↗</span></button>`;
  const coming=s=>`<div class="issue pending">${book}<div><b>${heading}</b><small>${local('La primera edición se publica al cerrar la octava ronda.','The first edition arrives when round eight closes.','第八轮结算后将发布第一期。')}</small></div><span>${s?.rounds.length||0} / 8</span></div>`;
  const outcome=method=>method==='rng'?local('Dados','Dice','掷骰'):method==='rescate'?local('Rescate','Rescue','救援'):method==='votos'?local('Votos','Vote','投票'):'—';
  const leaders=map=>{
   const best=Math.max(0,...map.values());
   return {best,keys:[...map].filter(([,n])=>best&&n===best).map(([key])=>key)};
  };
  // La clave de historial incluye al ganador. El token completo puede contener guiones bajos.
  function summarize(s,results){
   const byKey=new Map();
   for(const [key,h] of Object.entries(results||{})){
     if(!h||typeof h.ganador!=='string'||!key.endsWith('_'+h.ganador))continue;
     const code=bookKey(key.slice(0,-h.ganador.length-1));
     if(s.rounds.some(r=>r.key===code))byKey.set(code,h);
   }
   let dice=0,rescued=0,mysteries=0,games=0,details=0,counts=0;
   const votes=new Map(),hits=new Map(),attempts=new Map(),wins=[];
   for(const r of s.rounds){
     const match=byKey.get(r.key);wins.push(match);
     if(match){
       if(match.metodo==='rng')dice++;
       if(match.metodo==='rescate')rescued++;
       if(['rng','rescate','votos'].includes(match.metodo))games++;
       if(match.votosFinales){
         counts++;
         for(const [name,n] of Object.entries(match.votosFinales)){
           votes.set(name,(votes.get(name)||0)+count(n));
         }
       }else if(r.version===2&&match.metodo==='rescate')counts++;
     }
     if(r.version!==2)continue;
     details++;
     for(const [id,p] of Object.entries(r.jugadores||{})){
       if(p.d===1)mysteries++;
       if(p.p===1)attempts.set(id,(attempts.get(id)||0)+1);
       if(p.h===1)hits.set(id,(hits.get(id)||0)+1);
     }
   }
   return {wins,dice,rescued,mysteries,games,details,counts,favorite:leaders(votes),oracle:leaders(hits),attempts};
  }
  function portrait$1(name){
   const card=[...document.querySelectorAll('#grid .vote-btn')].find(b=>b.dataset.vote===name)?.closest('.card');
   const url=card?.querySelector('img')?.getAttribute('src');
   return url?`<img class="thumb" src="${escapeHTML(url)}" alt="">`:img('voto-ganador');
  }
  const sample=n=>local('Datos de '+n+' de '+perSeason+' rondas','Data from '+n+' of '+perSeason+' rounds','数据来自 '+n+'/'+perSeason+' 轮');
  const plural=(n,s,p,en,ep,zh)=>local(n+' '+(n===1?s:p),n+' '+(n===1?en:ep),n+zh);
  function headline(s,x){
   const [first,second]=s.board;
   if(!first)return '';
   const user=escapeHTML(first.name),lead=second&&first.points-second.points;
   if(lead===0)return local(
     'Empate en PA. '+user+' se llevó la copa '+(first.played>second.played?'por participar en más rondas.':'por llegar antes al puntaje final.'),
     'Tied on PA! '+user+' took the trophy '+(first.played>second.played?'by playing more rounds.':'by reaching the final score first.'),
     '积分相同！'+user+(first.played>second.played?' 凭借更多参赛轮次夺冠。':' 率先达到最终积分，获得冠军。'));
   if(lead&&lead<=15)return local('¡Por un pelo! Solo '+lead+' PA separaron a '+user+' del segundo puesto.','A photo finish! '+user+' won by just '+lead+' PA.','险胜！'+user+' 仅以 '+lead+' 分的优势夺冠。');
   if(x.games===8&&x.dice>=2)return local('Los dados tuvieron la última palabra en '+x.dice+' de las ocho rondas. ¡Que alguien revise esas patitas!','The dice settled '+x.dice+' of eight rounds. Someone check those paws!','八轮中有 '+x.dice+' 轮由骰子决定。快检查一下那些爪子！');
   if(x.details===8&&x.oracle.best===8)return local('Ocho rondas y ocho aciertos. ¡El Oráculo va a tener que compartir su bola de cristal!','Eight rounds, eight correct predictions. The Oracle may need to share that crystal ball!','八轮全中！先知该把水晶球借出去啦！');
   if(x.games===8&&x.rescued>0)return local('El clan sacó las garras. La sala de rescate decidió '+x.rescued+' de las ocho rondas.','Claws out! Rescues decided '+x.rescued+' of the eight rounds.','公会齐心协力，救援决定了八轮中的 '+x.rescued+' 轮。');
   return first.played===8?local(user+' sumó en las ocho rondas y se llevó la copa. ¡Asistencia perfecta!',user+' scored in all eight rounds and took the trophy. A perfect run!',user+' 在全部八轮中获得积分并夺冠。全勤登顶！'):local(user+' cerró la temporada en lo más alto del podio.',user+' finished the season on top of the podium.',user+' 在本赛季登上了冠军领奖台。');
  }
  function chronicle(s,results,cup){
   const x=summarize(s,results),best=s.board[0],players=new Map(s.board.map(p=>[p.id,p.name]));
   const points=s.board.reduce((n,v)=>n+v.points,0),full=s.board.filter(v=>v.played===perSeason).length;
   const highlights=[];
   const box=(icon,label,main,sub='')=>highlights.push(`<div class="newsStat">${icon}<div><small>${label}</small><strong>${main}</strong>${sub?'<small>'+sub+'</small>':''}</div></div>`);
   const champ=n=>escapeHTML(championName(n));
   const join=names=>names.join(' · ');
   if(x.favorite.best){
    const names=x.favorite.keys;
    box(portrait$1(names[0]),local('Favorito del clan','Clan favorite','公会最爱'),join(names.map(champ)),plural(x.favorite.best,'voto','votos','vote','votes',' 票')+(names.length>1?local(' por personaje',' each',' / 角色'):'')+(x.counts<8?' · '+sample(x.counts):''));
   }
   if(x.details&&x.oracle.best){
    const names=x.oracle.keys.map(id=>escapeHTML(players.get(id)||id)+' ('+x.oracle.best+'/'+x.attempts.get(id)+')');
    box(img('oraculo'),local('Más aciertos del Oráculo','Most correct predictions','预测命中最多'),join(names),local('Aciertos / predicciones','Hits / predictions','命中 / 预测'));
   }
   if(x.games){
     box(img('bendito-rng'),local('Desempates por dados','Dice tiebreakers','掷骰决胜'),String(x.dice));
     box(img('rescatista'),local('Rescates exitosos','Successful rescues','成功救援'),String(x.rescued));
   }
   if(x.details)box(img('pa'),local('Misterios resueltos','Mysteries solved','解谜成功次数'),String(x.mysteries));
   box(img('miembro-ejemplar'),local('Participación perfecta','Perfect participation','全程参与'),plural(full,'miembro','miembros','player','players',' 人'),local('Con PA en las ocho rondas','PA in all eight rounds','八轮均有积分'));
   const reel=x.wins.map((w,i)=>`<div class="roundStill"><span>0${i+1}</span>${w?portrait$1(w.ganador):img('pa')}<div><b>${w?champ(w.ganador):'—'}</b><small>${outcome(w?.metodo)}</small></div></div>`).join('');
   const caption=!x.details?local('Esta edición es anterior al registro del Oráculo y del misterio por ronda.','This edition predates per-round Oracle and mystery stats.','本赛季未记录逐轮预测和解谜数据。'):x.details<8?local('Oráculo y misterio','Oracle and mystery','预测和解谜')+' · '+sample(x.details):'';
   const cover=best?`<div class="frontPage"><div><small>${local('Campeón de temporada','Season champion','赛季冠军')}</small><h3>${escapeHTML(best.name)}</h3><b>${best.points} PA</b> · ${best.played}/8 ${local('rondas','rounds','轮')}</div>${cup(s.id)}</div>`:'';
   const notes=[caption,x.games<8?local('Resultados','Results','赛果')+' · '+sample(x.games):''].filter(Boolean).map(n=>'<p class="sample">'+n+'</p>').join('');
   return `<article class="journal"><div class="cap">${book} AXCEND LATAM / ${season$1(s.id)}</div><h2 id="dialogTitle">${heading}</h2>${cover}
 ${best?'<p class="newsLead">'+headline(s,x)+'</p>':''}
 <div class="newsLine">${plural(s.board.length,'participante','participantes','player','players',' 位参与者')}<span>✦</span>${points} PA ${local('del clan','for the clan','公会总积分')}</div>
 <div class="newsGrid">${highlights.join('')}</div>${notes}
 ${x.wins.some(Boolean)?'<h3>'+local('Ganadores por ronda','Round winners','各轮冠军')+'</h3><div class="reel">'+reel+'</div>':''}
 <button class="full" type="button" data-go="t${s.id}">${local('Ver clasificación final','View final standings','查看最终排名')}</button></article>`;
  }

  const paths={
    arrow:'M6 18 18 6M6 6h12v12',cup:'M6 3h12v6a6 6 0 0 1-12 0V3Zm0 2H2q0 7 5 7m11-7h4q0 7-5 7m-5 3v6m-5 0h10',
    medals:'M12 16a7 7 0 1 0 0-14 7 7 0 1 0 0 14ZM8 15l-1 7 5-3 5 3-1-7M12 6l1 2 2 .4-1.5 1.5.3 2L12 11l-1.8.9.3-2L9 8.4l2-.4Z',
    summary:'M9 5h12M9 12h12M9 19h12M3 5h1M3 12h1M3 19h1',
    rank:'M3 20h18M3 20V10h6v10m0 0V4h6v16m0 0v-7h6v7',
    help:'M12 22a10 10 0 1 0 0-20 10 10 0 1 0 0 20M9 9a3 3 0 1 1 4 2.8q-1 .4-1 2.2m0 3.1v.05'
  };
  const svg=id=>`<svg class="${id}" viewBox="0 0 24 24" aria-hidden="true"><path d="${paths[id]}"/></svg>`;
  const arrow=svg('arrow');
  const cup=n=>`<span class="cupPic">${img('cup')}<img alt="" src="data:image/svg+xml;charset=utf-8,${encodeURIComponent(cupNumber(n))}"></span>`;
  const tabs={cup:local('Vitrina','Showcase','奖杯馆'),medals:local('Medallas','Medals','勋章'),summary:local('Detalles','Details','积分详情'),rank:local('Clasificación','Rankings','排行榜')};
  const name=local('Mi actividad','My activity','我的活跃度'),close=local('Cerrar','Close','关闭');
  const days=n=>local(n+(n===1?' día':' días'),n+(n===1?' day':' days'),n+' 天');
  const season=n=>local('Temporada '+n,'Season '+n,'第 '+n+' 赛季');
  const place=n=>n?local(n+'.º puesto','Rank #'+n,'第 '+n+' 名'):local('Sin puesto','Unranked','未上榜');
  const me=local('Vos','You','你');
  const tiebreak=local('En caso de empate, gana quien participó en más rondas. Si siguen iguales, gana quien llegó antes al puntaje final.','Ties go to the player who joined more rounds, then to whoever reached the final score first.','若积分相同，参与轮次较多者获胜。若仍相同，则先达到最终积分者获胜。');
  const btn=(key,label,cls='full')=>`<button type="button" class="${cls}" data-go="${key}">${label}</button>`;
  const title=(label,pa)=>`<div class="spread heading"><h2>${label}</h2><span class="row lime bold">${img('pa')}${pa} PA</span></div>`;
  const info=p=>`<p class="footnote">${p}</p>`;
  const empty=p=>`<p class="empty">${p}</p>`;
  const formula=entries=>'<div class="formula">'+entries.map(([k,v],i)=>`<div><small>${k}</small><strong class="${i===2?'lime':''}">${v}</strong></div>`).join('')+'</div>';
  const rarity=[local('Común','Common','普通'),local('Poco común','Uncommon','罕见'),local('Rara','Rare','稀有'),local('Épica','Epic','史诗'),local('Legendario','Legendary','传说'),local('Exclusiva','Exclusive','限定'),local('Distinción','Honor','荣誉')];
  const colors$1=['#c6d1d5','#66e6c4','#79c9ff','#d5a4ff','#ffbf6a','#ffce76','#76ded2'];
  const acts={v:local('Votar o rescatar','Vote or rescue','投票或救援'),p:local('Hacer una predicción','Predict a winner','预测获胜者'),m:local('Jugar al misterio','Play the mystery','参与神秘吉祥物挑战'),d:local('Descubrir al personaje','Solve the mystery','猜中神秘角色')};
  const secret=local('Logro secreto','Secret achievement','隐藏成就');
  const present=local('¡Presente!','Checked in!','每日签到');
  const dailyRules=local('Cada cinco días seguidos cargás una barra. El aumento se aplica al día siguiente, hasta 10 PA diarios. Si faltás, conservás tu récord y los PA. Volvés a sumar al superarlo.','Every five consecutive days fill one segment. The rate goes up the next day, to a maximum of 10 PA per day. After a missed day you keep your best and your points. Beat your record to earn more.','连续登录每满五天点亮一格，次日起提高奖励，每天最多 10 PA。中断后保留最高纪录和已得积分，再次打破纪录才可继续获得积分。');
  const dailyOnly=local('Solo cuenta la primera visita del día. La asistencia suma al total personal y queda fuera de la temporada.','Only your first visit each day counts. Check-ins add to your lifetime score only.','每天首次登录计入签到。签到积分仅计入个人总分，不计入赛季排名。');
  const first=local('Primer voto','First vote','首票');
  const winningVote=local('Voto ganador','Winning Vote','押中冠军');
  const oracle=local('Oráculo','Oracle','先知');
  const vision=local('Triple visión','Triple Vision','三重预见');
  const rescuer=local('Rescatista','Rescuer','救援者');
  const hitLabel=local('Aciertos','Hits','猜中');
  const streakLabel=local('Racha','Streak','连中');
  const visionRule=local('Cada tres aciertos seguidos en el Oráculo ganás otra medalla. Si fallás, la racha vuelve a cero y conservás tus medallas, tus PA y tu récord. Saltarte una predicción mantiene la racha.','Every three correct predictions in a row earn another medal. A miss resets your streak. You keep your medals, PA and best streak. Skipping a prediction preserves your streak.','先知预测每连续猜中三次就获得一枚勋章。猜错时仅当前连中次数归零，已获得的勋章、积分和最高纪录都会保留。跳过预测不会中断连中。');
  const comboAwards=[
   ['doble-intuicion',local('Doble intuición','Double Intuition','双重直觉'),2,'doble',
    local('Votá por el ganador y acertá la predicción del Oráculo en la misma ronda. Podés elegirlo al votar o por separado.','Cast a regular vote for the winner and predict that same winner in the same round. You can submit both together or separately.','在同一轮中，用普通票支持冠军并正确预测冠军。可以同时提交，也可以分开操作。')],
   ['bendito-rng',local('BENDITO RNG!','BLESSED RNG!','骰运天降！'),2,'rng',
    local('Votá por el campeón que gane el desempate por dados. Solo cuenta el ganador definitivo.','Cast a regular vote for the champion who wins the dice tiebreaker. Only the final result counts.','用普通票支持在掷骰决胜中获胜的角色。仅以最终结果为准。')]
  ];
  const careerAwards=[
   ['clarividencia',local('Clarividencia','Clairvoyance','未卜先知'),4,
    local('Acertá seis predicciones seguidas en el Oráculo. El récord se conserva aunque después falles.','Predict six winners in a row. Your best streak still counts after a miss.','连续六次预测正确。之后即使猜错，最高纪录仍然有效。')],
   ['miembro-ejemplar',local('Miembro ejemplar','Model Member','模范成员'),3,
    local('Ingresá con tu cuenta durante 30 días consecutivos. Cuenta tu mejor racha de asistencia.','Check in for 30 consecutive days. Your best check-in streak counts.','连续签到 30 天。以最高连续签到纪录为准。')],
   ['lealtad-absoluta',local('Lealtad absoluta','Unwavering Loyalty','忠贞不渝'),4,
    local('Alcanzá 100 días consecutivos de asistencia. Conservás también la medalla de los 30 días.','Reach 100 consecutive check-ins. You keep your 30-day medal too.','连续签到 100 天。你也会保留 30 天签到勋章。')],
   ['veterano-axn',local('Veterano AXN','AXN Veteran','AXN 元老'),3,
    local('Sumá PA de temporada en 25 rondas distintas con resultado confirmado. Podés completarlas en varias temporadas.','Earn season PA in 25 different completed rounds across any number of seasons.','在 25 个已结算的不同轮次获得赛季积分，可跨赛季累计。')],
   ['dinastia',local('Dinastía','Dynasty','王朝'),4,
    local('Ganá tres copas de temporada. No hace falta que sean consecutivas.','Win three season trophies. They do not have to be consecutive.','累计获得三座赛季奖杯，无需连续夺冠。')]
  ];
  const secretAwards=[
   ['primera-vista',local('Amor a primera vista','Love at First Sight','一见钟情'),'flechazo',
    local('Descubriste a la mascota misteriosa y le diste tu voto normal en la misma ronda, en cualquier orden.','You solved the mystery and cast your regular vote for that same character in one round, in either order.','你在同一轮内猜出了神秘吉祥物，也把普通票投给了该角色，先后顺序不限。')],
   ['good-boy','Good Boy','goodBoy',
    local('Durante siete días seguidos completaste lo disponible. Cuentan el voto o rescate y el Oráculo de la ronda, más una pista o respuesta por día hasta resolver el misterio. Con la ronda cerrada basta con entrar, pero al menos un día tiene que ser de juego.','Complete all available activities for seven days in a row. Vote or rescue and predict once per round. Use a clue or guess daily until you solve the mystery. Visiting during a closed round counts, but at least one day must include play.','连续七天完成可参与的活动。每轮投票或救援一次并预测冠军，每天使用线索或回答一次，直到猜出神秘角色。轮次结束后登录即可延续天数，但七天中至少有一天须参与活动。')],
   ['elegido',local('El Elegido','The Chosen One','天选之人'),'elegido',
    local('En una sola ronda emitiste el primer voto, votaste por el ganador, acertaste el Oráculo y descubriste a la mascota misteriosa.','You cast the first vote, backed the winner, predicted the result and solved the mystery in a single round.','你在同一轮投出首票、支持冠军、预测正确并猜出了神秘吉祥物。')],
   ['no-correspondido',local('Amor no correspondido','Unrequited Love','单相思'),'desamor',
    local('Votaste cinco veces por el mismo campeón sin que ganara en ninguna de esas cinco ocasiones.','You voted for the same champion five times without a win on any of those occasions.','你五次投票支持同一名角色，而该角色在这五次都未获胜。')]
  ];
  function catalog$1(personal,stats,extra,seasons=[]){
    const rows=[];
    const add=(id,label,grade,qty,each,desc,hide=false)=>{
      if(qty>0)rows.push({id,label,grade,qty,each,desc,hidden:hide,pa:qty*each});
    };
    add('primer-voto',first,2,count(stats.primer_voto_ronda),rates.f,local('Registraste el primer voto normal de una ronda. Una sola persona puede ganarla por ronda.','You cast the first regular vote. Only one player can earn this medal each round.','你投出了本轮第一张普通选票。每轮只有一人可获得。'));
    const hits=count(stats.predicciones_acertadas);
    add('voto-ganador',winningVote,2,count(personal.g),rates.g,local('Votaste por quien ganó la ronda, incluso si se decidió por dados. Solo cuenta tu voto normal. Podés ganar esta medalla sin hacer una predicción.','Your regular vote went to the winner, even if a dice roll broke the tie. You can earn this medal without making a prediction.','你在普通投票中支持的角色最终获胜，掷骰决胜也算。无需参与预测，救援票另计。'));
    add('oraculo',oracle,1,hits,rates.h,local('Cada vez que predecís al ganador sumás una medalla de Oráculo. Tus aciertos se acumulan, aunque votes por otro campeón o falles más adelante.','Each correct prediction earns an Oracle medal. Your hits add up even if you vote for someone else or miss a later prediction.','每次猜中冠军都可获得一枚先知勋章。即使投票给其他角色或之后猜错，已猜中的次数也会保留。'));
    const triples=visionMedals(personal.s,stats);
    add('triple-vision',vision,3,triples,rates.s,visionRule);
    for(const [id,name,grade,key,desc] of comboAwards)add(id,name,grade,count(personal[key]),rates[key],desc);
    const progress=milestones(personal,stats,seasons);
    for(const [id,name,grade,desc] of careerAwards)add(id,name,grade,progress[id]>=goals[id]?1:0,oneTime[id],desc);
    for(const [id,name,key,desc] of secretAwards)add(id,name,4,personal[key]?1:0,oneTime[id],desc,true);
    add('rescatista',rescuer,2,count(personal.r),rates.r,local('Apoyaste un rescate ganador. Cada apoyo se premia una vez, aunque pase a otra ronda.','You supported a successful rescue. Each rescue counts once, even if it carries over.','你参与了成功救援。每次支援只奖励一次，即使跨轮保留也不重复计算。'));
    add('cumlicker','Certified CUMLicker',4,count(extra.cert),rates.c,local('Cada cinco misterios resueltos en rondas diferentes ganás otra medalla.','Earn a medal for every five mysteries solved in different rounds.','每在五个不同的轮次中解开谜题，即可再获得一枚勋章。'),true);
    add('boyfriend','BoyFriend',4,extra.boyfriend?1:0,25,local('Después de revelar a la mascota completaste sus cinco diálogos especiales. Es un premio personal que se obtiene una sola vez.','After revealing the mascot, you unlocked all five special lines. A one-time lifetime reward.','揭晓吉祥物后，你解锁了全部五段特殊对话。仅奖励一次，只计入个人总分。'),true);
    const record=count(personal.asistencia?.record);
    add('daily',present,0,1,points$1(record),dailyRules);
    if(extra.leader)add('lider',local('Líder','Leader','会长'),6,1,0,local('Liderás el clan.','You lead the clan.','你是公会会长。'));
    if(extra.deputy)add('sublider',local('Sublíder','Deputy','副会长'),6,1,0,local('Ayudás a dirigir el clan.','You help lead the clan.','你协助管理公会。'));
    if(extra.top)add('support',local('Más rescates','Top supporter','救援之星'),6,1,0,local('Estás entre quienes más rescates apoyaron.','You are among the most active rescue supporters.','你是参与救援次数最多的成员之一。'));
    const actions=Object.entries(acts).map(([k,label])=>({label,each:rates[k],qty:count(personal[k]),pa:rates[k]*count(personal[k])}));
    const sum=arr=>arr.reduce((a,r)=>a+r.pa,0),base=sum(actions),bonus=sum(rows);
    return {rows,actions,base,bonus,total:base+bonus,record,hits,triples,progress,streak:count(stats.streak_actual),best:bestStreak(stats)};
  }
  function entry(){
    return btn('cup',img('pa')+'<span><small>'+name+'</small><b id="paValue">…</b></span><i>↗</i>','pa-primary')+
      btn('medals',svg('medals')+tabs.medals,'pa-link')+btn('rank',svg('rank')+tabs.rank,'pa-link')+'<div class="pa-info" role="status"></div>';
  }
  function skeleton(){
   const x=btn('close','×','close');
   return `<dialog id="hub" aria-label="${name}"><div class="shell">
 <header class="top">${img('pa')}<h2>${name}</h2>${btn('guide',svg('help')+local('Cómo sumar','Earn points','积分规则'),'btn')}${x}</header>
 <section class="hero"><div><button class="editHero" id="editHero" type="button" aria-label="${editLabel}" data-go="profile"></button><div class="identity"><h1></h1>${btn('summary','','score')}</div><button data-go="rank" id="seasonQuick"></button><button type="button" data-go="checkin" id="dailyJump"></button></div><div class="pics" aria-hidden="true"><i></i><i></i><i></i></div></section>
 <main><div class="content"><nav aria-label="${name}">${Object.keys(tabs).map(key=>btn(key,svg(key)+tabs[key],'navKey')).join('')}</nav><div id="view"></div></div><aside id="attendance"></aside></main>
 </div></dialog><dialog id="sheet" aria-labelledby="dialogTitle">${x}<div id="inside"></div></dialog>`;
  }
  const closeText=close;
  function live(s){
   const n=s.points.length;
   const progress=Array.from({length:perSeason},(_,i)=>'<i class="'+(i<n?'on':'')+'"></i>').join('');
   return `<button class="seasonPanel ongoing" data-go="t${s.id}"><span class="laurel" aria-hidden="true"></span>${cup(s.id)}<span class="seasonInfo"><span class="cap statusDot">${local('En juego','In progress','进行中')}</span><strong class="seasonName">${season(s.id)}</strong><span class="scoreLine"><b>${s.confirmed} PA</b><span>${place(s.place)}</span></span><span class="roundProgress" aria-hidden="true">${progress}</span><span class="roundLabel">${local(n+' de 8 rondas cerradas',n+' of 8 rounds closed','已结束 '+n+'/8 轮')}</span></span>${arrow}</button>`;
  }
  function plot(s){
   const peak=Math.max(1,...s.points);
   return '<span class="roundPlot">'+s.points.map((v,i)=>`<span><b>${v}</b><i class="${v===peak?'peak':''}" style="height:${Math.round(46*v/peak)}px"></i><small>${local('R'+(i+1),'R'+(i+1),'第'+(i+1)+'轮')}</small></span>`).join('')+'</span>';
  }
  const champ=s=>s.board[0]?local('Campeón · ','Champion · ','冠军 · ')+escapeHTML(s.board[0].name):local('Sin campeón','No winner','无冠军');
  const final=local('Tu puntaje final','Your final score','你的最终积分');
  const rounds=s=>local(s.played+' de 8 rondas',s.played+' of 8 rounds','参与 '+s.played+'/8 轮');
  function historyCup(s){
   return `<button class="seasonPanel past" data-go="t${s.id}"><span class="pastTop">${cup(s.id)}<span class="seasonInfo"><span class="cap">${svg('cup')}${champ(s)}</span><strong class="seasonName">${season(s.id)}</strong><span class="finishLine">${place(s.place)} · ${rounds(s)}</span></span><span class="recordScore"><b>${s.confirmed} PA</b><small>${final}</small></span></span><span class="plotHead"><span class="cap">${local('Tus PA por ronda','Your PA per round','每轮获得的 PA')}</span><span>${local('Ver detalles','Details','查看详情')} ${arrow}</span></span>${plot(s)}</button>`;
  }
  function hall(all){
   if(!all.length)return empty(local('La primera copa aparecerá cuando empiece la temporada.','The first trophy will appear when the season begins.','赛季开始后将显示首座奖杯。'));
   const past=all.filter(x=>x.closed),won=past.filter(x=>x.won).length;
   return `<div class="spread heading hall"><h2>${local('Copas de temporada','Season trophies','赛季奖杯')}</h2><span class="wins">${svg('cup')}${local(won+(won===1?' victoria':' victorias'),won+(won===1?' win':' wins'),won+' 次夺冠')}</span></div>${all.filter(s=>!s.closed).map(live).join('')}<div class="heading historyTitle"><h2>${local('Historial de temporadas','Season history','历史赛季')}</h2></div>${past.map(s=>'<div class="pastIssue">'+historyCup(s)+journalLink(s)+'</div>').join('')||coming(all[0])}`;
  }
  function trophyDetail(s){
   const standing=s.closed?'<div class="finalBoard"><div class="cap">'+local('Clasificación final','Final standings','最终排名')+'</div>'+s.board.map((r,i)=>`<div class="finalRow ${i===s.place-1?'mine':''}"><span>#${i+1}</span><strong>${escapeHTML(r.name)}</strong><small>${r.played}/8</small><b>${r.points} PA</b></div>`).join('')+'</div>':'';
   const note=s.won?local('Estos PA ya forman parte de tu actividad total.','These points are already included in your lifetime total.','这些积分已计入你的个人总分。'):s.closed?local('Tu resultado queda en el historial.','Your result stays in your history.','你的成绩已存入历史记录。'):local('Tras ocho rondas válidas la copa se entrega a una sola persona.','One player takes the trophy after eight valid rounds.','八轮有效投票结束后，只有一名玩家可获得奖杯。');
   return `<div class="medalArt trophy trophyR4" style="--metal:#ffc569">${cup(s.id)}<div class="rarity">${s.closed?champ(s):rarity[5]}</div><h2 id="dialogTitle">${season(s.id)}</h2></div><div class="dialogBody trophyBody"><div class="finalScore"><small>${s.closed?final:local('Tu puntaje confirmado','Your confirmed score','你的已确认积分')}</small><strong>${s.confirmed} PA</strong><span>${place(s.place)} · ${rounds(s)}</span></div><p>${note}</p>${s.closed?journalLink(s):''}${standing}${info(tiebreak)}${btn(s.closed?'cup':'rank',s.closed?tabs.cup:tabs.rank)}</div>`;
  }
  function medalGrid(d,all){
   const subtitle=id=>id==='oraculo'?hitLabel+' · ':id==='triple-vision'?streakLabel+' · ':'';
   const cards=d.rows.filter(r=>r.id!=='daily'||d.record).map(r=>`<button class="medal" data-tier="${tier(r)}" data-go="m-${r.id}" style="--metal:${colors$1[r.grade]}"><span class="spread"><span class="rarity">${rarity[r.grade]}</span><span class="qty">${r.id==='daily'?days(d.record):'×'+r.qty}</span></span>${medalPicture(r)}<h3>${r.label}</h3><span class="medalAmount">${subtitle(r.id)}${r.pa?r.pa+' PA':rarity[6]}</span>${arrow}</button>`).join('');
   const trophies=all.filter(s=>s.won).map(s=>`<button class="medal trophyCard" data-go="t${s.id}" style="--metal:#f6cd70"><span class="spread"><span class="rarity">${rarity[5]}</span><span class="qty">#1</span></span>${cup(s.id)}<h3>${season(s.id)}</h3><span class="earnedScore">${s.confirmed} PA · ${local('Temporada','Season','赛季')}</span>${arrow}</button>`).join('');
   const progress=!d.triples?'<div class="nextVision">'+img('triple-vision')+'<div>'+visionProgress(d)+'<p>'+local('Acertá tres predicciones seguidas para ganar tu primera medalla de racha (+15 PA).','Get three predictions right in a row for your first streak medal (+15 PA).','连续猜中三次预测即可获得首枚连中勋章（+15 PA）。')+'</p></div></div>':'';
   return title(local('Mis medallas','My medals','我的勋章'),d.bonus)+'<div class="collection">'+cards+trophies+'</div>'+info(cards||trophies?local('Elegí una medalla para ver cómo la ganaste.','Select a medal to see how you earned it.','选择一枚勋章，查看获得方式。'):local('Acá aparecerán tus medallas.','Your medals will appear here.','你的勋章将在此显示。'))+progress;
  }
  function visionProgress(d){
   const progress=d.streak%visionSize;
   const gems=Array.from({length:visionSize},(_,i)=>'<i class="'+(i<progress?'lit':'')+'"></i>').join('');
   const next=local('Próxima Triple visión','Next Triple Vision','下一枚三重预见');
   const stats=[[hitLabel,d.hits],[streakLabel,d.streak],[local('Récord','Best','最高纪录'),d.best]];
   return `<div class="visionMeter"><div class="spread"><b>${next}</b><strong>${progress}/${visionSize}</strong></div><div class="visionTrack" aria-hidden="true">${gems}</div><div class="visionStats">${stats.map(([label,n])=>'<small>'+label+' <b>'+n+'</b></small>').join('')}</div></div>`;
  }
  function medalDetail(r,d){
   const progress=r.id==='oraculo'?visionProgress(d):
    oneTime[r.id]?info(local('Una vez por cuenta · Solo suma al total personal','Once per account · Lifetime PA only','每个账号仅可获得一次 · 仅计入个人总分')):
    comboAwards.some(([id])=>id===r.id)?info(local('Acumulable · Suma al total personal y a la temporada','Repeatable · Counts toward lifetime and season PA','可重复获得 · 计入个人总分和赛季积分')):'';
   return `<div class="medalArt" data-tier="${tier(r)}" style="--metal:${colors$1[r.grade]}">${medalPicture(r)}<div class="rarity">${rarity[r.grade]}</div><h2 id="dialogTitle">${r.label}</h2></div><div class="dialogBody">${r.hidden?'<strong class="secretTag">'+secret+'</strong>':''}<p>${r.desc}</p>${progress}${evolution(r)}${r.each?formula([[local('Cantidad','Owned','数量'),'×'+r.qty],[local('Por medalla','Per medal','每枚积分'),r.each+' PA'],[local('Total','Total','合计'),r.pa+' PA']]):''}</div>`;
  }
  const recordLabel=local('Tu récord','Best streak','最高纪录'),currentLabel=local('Racha actual','Current streak','当前连续天数');
  function dailyDetail(d,now){
   const table='<table class="levels"><thead><tr><th>'+local('Días de récord','Record days','连续天数')+'</th><th>'+local('PA diarios','Daily PA','每日 PA')+'</th><th>'+local('Acumulado','Total','累计')+'</th></tr></thead><tbody>'+levels.map((r,i)=>`<tr class="${Math.min(5,Math.floor(d.record/5))===i?'lit':''}"><td>${i===5?'26+':(5*i+1)+'–'+(5*i+5)}</td><td>+${r} PA</td><td>${i===5?'115+':points$1(5*(i+1))} PA</td></tr>`).join('')+'</tbody></table>';
   return `<div class="medalArt dailyArt" style="--metal:#c6d1d5">${img('daily')}<div class="rarity">${rarity[0]}</div><h2 id="dialogTitle">${present}</h2></div><div class="dialogBody dailyText"><p>${dailyRules}</p>${formula([[currentLabel,days(now)],[recordLabel,days(d.record)],[local('Tu aporte','Lifetime','累计'),points$1(d.record)+' PA']])}${table}${info(dailyOnly)}${btn('close',close)}</div>`;
  }
  function attendanceBox(d,now,s,pending,problem){
   const frozen=now<d.record,level=Math.min(5,Math.floor(now/5)),max=level===5,left=(level+1)*5-now;
   const condition=frozen?local('Récord congelado','Record frozen','纪录已保留'):max?local('Carga máxima','Fully charged','能量已满'):local('Carga ','Charge ','能量 ')+level+'/5';
   const next=frozen?0:nextRate(now);
   const tip=frozen?local('Para igualar tu récord faltan ','Match your record in ','距离追平纪录还差 ')+days(d.record-now):max?local('Mantené la racha para sumar 10 PA diarios.','Keep your streak for 10 PA a day.','保持连续登录，每天可获得 10 PA。'):local('En '+days(left)+' desbloqueás +'+levels[level+1]+' PA por día.','Unlock +'+levels[level+1]+' PA per day in '+days(left)+'.','再连续登录 '+left+' 天，每日奖励将提高至 '+levels[level+1]+' PA。');
   const track=levels.slice(1).map((_,i)=>`<i class="${i<level?'filled':''}"><b style="--left:${(5-Math.max(0,Math.min(5,now-i*5)))*20}%"></b></i>`).join('');
   const ticks=levels.slice(1).map((_,i)=>`<span class="${i<level?'done':''}">${(i+1)*5}</span>`).join('');
   const open=s&&!s.closed;
   const personalScore=open?`<div class="passNote"><div class="spread"><span>${local('Esta ronda','This round','本轮积分')}</span><strong>${s.provisional} PA</strong></div><p>${local('La clasificación se actualiza al cierre de cada ronda.','Rankings update at the end of each round.','每轮结束后更新排名。')}</p></div>`:'';
   return `<div class="sideHead"><span class="cap">${local('Asistencia diaria','Daily check-in','每日签到')}</span></div><div class="calendar"><button data-go="m-daily" aria-label="${present}">${img('daily')}</button><div><div class="rarity">${rarity[0]}</div><h2>${present}</h2><p>${points$1(d.record)} PA · ${local('Total','Lifetime','累计')}</p></div></div>
 <div class="stats ${frozen?'frozen':max?'charged':''}"><div class="row"><div><small>${currentLabel}</small><strong>${days(now)}</strong></div><div><small>${recordLabel}</small><strong class="lime">${days(d.record)}</strong></div></div>
 <div class="spread powerHead"><span id="condition">${condition}</span>${btn('m-daily',local('Ver niveles','View tiers','奖励等级')+arrow,'tiersLink')}</div>
 <div class="power" role="progressbar" aria-label="${present}" aria-valuemin="0" aria-valuemax="25" aria-valuenow="${Math.min(25,now)}"><div class="track">${track}</div></div><div class="ticks">${ticks}</div>
 <div class="spread reward"><span>${local('Mañana','Tomorrow','明日')}</span><strong>+${next} PA</strong></div><small id="upcoming">${tip}</small></div>${info(problem||(!pending?dailyOnly:local('Sincronizando asistencia…','Syncing check-in…','签到同步中…')))}${personalScore}`;
  }
  function breakdown(d){
   const line=(label,sub,pa)=>`<div class="listline"><div>${label}<small>${sub}</small></div><span class="bold">${pa} PA</span></div>`;
   const normal=r=>line(r.label,r.qty+' × '+r.each+' PA',r.pa);
   const medals=d.rows.filter(r=>r.pa&&!r.hidden&&r.id!=='daily').map(normal);
   const other=d.rows.filter(r=>r.hidden).reduce((a,r)=>a+r.pa,0);
   if(other)medals.push(line(local('Otras medallas','Other medals','其他勋章'),local('Detalles en Medallas','See Medals for details','详见勋章'),other));
   if(d.record)medals.push(line(present,recordLabel+' · '+days(d.record),points$1(d.record)));
   return title(local('Actividad total','Lifetime activity','累计活跃度'),d.total)+`<div class="pair"><div><span>${local('Por participar','Participation','参与')}</span><strong class="bold lime">${d.base} PA</strong></div><div><span>${tabs.medals}</span><strong class="bold">${d.bonus} PA</strong></div></div><div class="split"><i style="flex:${d.base}"></i><i style="flex:${d.bonus}"></i></div><div class="list">${d.actions.map(normal).join('')}</div>`+title(tabs.medals,d.bonus)+(medals.length?'<div class="list">'+medals.join('')+'</div>':'')+info(local('El total se conserva entre temporadas.','Your lifetime points carry over to new seasons.','个人总积分跨赛季保留。'));
  }
  const waiting=local('La tabla se completa al cerrar la primera ronda con puntos.','Rankings appear after the first scoring round closes.','首个有积分的轮次结束后将显示排名。');
  function ranking(s,profiles){
   if(!s)return empty(waiting);
   const board=s.board.map((r,i)=>`<div class="listline ${i===s.place-1?'me':''}"><span class="row"><span class="position">#${i+1}</span><span class="badgeInitial" aria-hidden="true">${face(profiles[r.id]?.foto,r.name)}</span><span class="rankName"><strong>${escapeHTML(r.name)}${i===s.place-1?' · '+me:''}</strong><small>${profileTitle(profiles[r.id]?.titulo)}</small></span></span><span class="bold">${r.points} PA</span></div>`).join('');
   return title(season(s.id),s.confirmed)+info(local('Rondas cerradas','Rounds completed','已结束轮次')+' · '+s.points.length+'/8')+(board?'<div class="list">'+board+'</div>':empty(waiting))+info(tiebreak);
  }
  function guide(d){
   const meter=id=>{
     const max=goals[id],n=Math.min(max,d.progress[id]);
     return `<div class="goalTrack"><span aria-hidden="true"><i style="width:${n*100/max}%"></i></span><b>${n===max?'✓ ':''}${n} / ${max}</b></div>`;
   };
   const row=(k,v)=>`<div class="row earn"><span>${k}</span><strong>+${v} PA</strong></div>`;
   const award=(id,label,rate,rule)=>`<div class="earnMedal">${img(id)}<div>${row(label,rate)}<small>${rule}</small></div></div>`;
   return `<div class="guide"><div class="cap lime">AXCEND LATAM</div><h2 id="dialogTitle">${local('Puntos de actividad','Activity points','活跃积分')} · PA</h2><p>${local('Cada acción suma una vez por ronda, hasta 40 PA antes de las medallas. En el misterio cuenta la primera pista o respuesta.','Each action counts once per round, up to 40 PA before medals. Your first clue or guess counts as playing.','每项行动每轮只计一次，获得勋章前每轮最多可得 40 PA。使用首个提示或首次提交答案即算参与挑战。')}</p>${Object.entries(acts).map(([k,v])=>row(v,rates[k])).join('')}
 <h3>${local('Medallas acumulables','Repeatable medals','可重复获得的勋章')}</h3><p>${visualNote}</p>
 ${award('primer-voto',first,rates.f,local('Sé el primero en emitir un voto normal.','Cast the first regular vote of the round.','投出本轮第一张普通选票。'))}
 ${award('voto-ganador',winningVote,rates.g,local('Votá por el campeón que gane la ronda. Solo cuentan los votos normales.','Cast a regular vote for the round winner. Rescue votes count separately.','用普通票支持本轮冠军，救援票另计。'))}
 ${award('rescatista',rescuer,rates.r,local('Apoyá un rescate que llegue a la meta.','Back a rescue that reaches its target.','参与一次成功的救援。'))}
 ${award('oraculo',oracle,rates.h,local('Acertá el ganador con tu predicción. Podés ganar también Voto ganador en la misma ronda.','Predict the winner. You can also earn Winning Vote in the same round.','猜中本轮冠军。可与「押中冠军」在同一轮获得。'))}
 ${award('triple-vision',vision,rates.s,visionRule)}${visionProgress(d)}
 ${comboAwards.map(([id,label,,key,rule])=>award(id,label,rates[key],rule)).join('')}
 <h3>${local('Hitos personales','Personal milestones','个人里程碑')}</h3>
 <p>${local('Cada hito se premia una vez por cuenta. Sus PA solo se suman a tu total personal.','Each milestone earns a one-time reward for your lifetime score only.','每个里程碑仅奖励一次，积分只计入个人总分。')}</p>
 ${careerAwards.map(([id,label,,rule])=>award(id,label,oneTime[id],rule)+meter(id)).join('')}
 <h3>${present}</h3><p>${dailyRules} ${dailyOnly}</p><h3>${tabs.cup}</h3><p>${local('La tabla se actualiza al cierre. Cada ocho rondas con puntos se entrega una copa al primer puesto. La copa conserva el puntaje final sin volver a sumarlo.','Rankings update at the close of each round. Every eight scoring rounds the top player receives a trophy displaying their final score, with no duplicate points.','每轮结束后更新排名。每八个有积分的轮次结束后，第一名可获得一座显示最终积分的奖杯，积分不会重复计算。')} ${tiebreak}</p>${btn('close',close)}</div>`;
  }
  function sheetContent(key,model){
   const {d,all,now}=model;
   if(key==='guide')return guide(d);
   if(key.startsWith('chronicle-')){
     const season=all.find(s=>s.closed&&'chronicle-'+s.id===key);
     return season?chronicle(season,model.results,cup):'';
   }
   if(key==='m-daily')return dailyDetail(d,now);
   const row=d.rows.find(r=>'m-'+r.id===key);
   if(row)return medalDetail(row,d);
   const s=all.find(x=>'t'+x.id===key);
   return s?trophyDetail(s):'';
  }
  function draw$1(root,tab,model){
   const {d,all,now,pending,problem,display}=model,s=all[0],q=selector=>root.querySelector(selector);
   q('h1').textContent=display;
   q('.score').innerHTML=img('pa')+'<span class="bold">'+d.total+' PA</span>'+arrow;
   q('#seasonQuick').innerHTML=svg('cup')+(s?season(s.id)+' · '+place(s.place)+' · '+s.confirmed+' PA':tabs.rank);
   for(const b of root.querySelectorAll('nav button'))b.setAttribute('aria-pressed',String(b.dataset.go===tab));
   q('#dailyJump').textContent=local('Asistencia','Check-in','签到')+' · '+days(now)+' ↓';
   q('#view').innerHTML=tab==='cup'?hall(all):tab==='summary'?breakdown(d):tab==='medals'?medalGrid(d,all):ranking(s,model.profiles);
   q('#attendance').innerHTML=attendanceBox(d,now,s,pending,problem);
  }

  const panel=document.getElementById('activityEntry');
  const root=document.getElementById('activityHost').attachShadow({mode:'open'});
  root.innerHTML=skeleton();
  root.prepend(document.getElementById('activityTemplate').content.cloneNode(true));
  const hub=root.getElementById('hub'),sheet=root.getElementById('sheet');
  for(const x of root.querySelectorAll('.close'))x.setAttribute('aria-label',closeText);
  const offline$1=local('Actividad sin sincronizar. Revisá la conexión.','Activity not synced. Check your connection.','活跃度尚未同步，请检查网络连接。');
  let cfg=null,online=false,account$1=null,tab='cup',detail='',queued=false;
  let results={};
  function updateResults(data){results=data;schedule$1();}
  const editor=profileEditor(root,async(a,titulo,foto,prev)=>{
   const failure=msg=>{throw Object.assign(Error(msg),{userMessage:msg})};
   await roundWrite(db,async()=>{
     const path='actividad/perfiles/'+a.id;
     const [pin,p]=await Promise.all([get(ref(db,'usuarios/'+a.id+'/pin_hash')),get(ref(db,path))]);
     if(account$1!==a||!pin.exists()||!pin.val())throw Error('session');
     const current=p.val()||{};
     if(current.titulo!==prev.titulo||current.foto!==prev.foto)
       failure(local('El perfil cambió. Volvé a abrir el editor.','Profile changed. Reopen the editor.','资料已更改，请重新打开编辑器。'));
     if(!eligible(model(a).d,titulo))
       failure(local('Ese título ya no está disponible. Elegí otro.','This title is no longer available. Choose another.','该称号已不可用，请选择其他称号。'));
     return {[path]:!titulo&&!foto?null:{titulo:titulo||null,foto:foto||null}};
   });
  });
  document.getElementById('profileOpen').addEventListener('click',()=>choose('profile'));
  // Verificamos solo el contador del título en uso que pueda variar por correcciones.
  const reversible=new Map([['doble-intuicion','doble'],['bendito-rng','rng'],['rescatista','r'],
   ['voto-ganador','g'],['triple-vision','s'],['primera-vista','flechazo'],['good-boy','goodBoy'],
   ['elegido','elegido'],['no-correspondido','desamor']]);
  function visibleProfiles(a,all,d){
   const profiles={};
   for(const r of all[0]?.board||[]){
     const p=a.profiles[r.id];
     if(!p)continue;
     let ok=true;
     if(r.id===a.id)ok=eligible(d,p.titulo);
     else if(p.titulo&&!['axn','cumlicker','boyfriend','miembro-ejemplar','lealtad-absoluta'].includes(p.titulo)){
       const record=a.checks.get(r.id),personal=record?{[record.key]:record.value}:{};
       const seasons=['dinastia','veterano-axn'].includes(p.titulo)?all.map(s=>({
         played:s.board.find(row=>row.id===r.id)?.played||0,won:s.closed&&s.board[0]?.id===r.id
       })):[];
       ok=eligible(catalog$1(personal,a.clan?.[r.id]||{},{},seasons),p.titulo);
     }
     profiles[r.id]=ok?p:{foto:p.foto};
   }
   return profiles;
  }
  function releaseRank(a){
   a?.rankingStop?.();
   if(!a)return;
   a.rankingStop=null;a.profiles={};
   for(const check of a.checks.values())check.stop();
   a.checks.clear();
  }
  function watchRanking(){
   const a=account$1;
   if(!a)return;
   if(!hub.open||tab!=='rank'){
     releaseRank(a);return;
   }
   if(!a.rankingStop)a.rankingStop=onValue(ref(db,'actividad/perfiles'),snap=>{
     if(a!==account$1||!hub.open||tab!=='rank')return;
     a.profiles=snap.val()||{};
     for(const [id,c] of a.checks){
       if(reversible.get(a.profiles[id]?.titulo)!==c.key){c.stop();a.checks.delete(id);}
     }
     for(const [id,p] of Object.entries(a.profiles)){
       const key=reversible.get(p?.titulo);
       if(!key||id===a.id||a.checks.has(id))continue;
       const check={key};a.checks.set(id,check);
       check.stop=onValue(ref(db,'actividad/personal/'+id+'/'+key),value=>{
         check.value=value.val();if(a===account$1)schedule$1();
       },()=>{check.value=null;schedule$1();});
     }
     schedule$1();
   },()=>{if(account$1===a){a.profiles={};schedule$1();}});
  }
  function model(a){
   const today=clanDay(now());
   const all=cfg?seasonList(a.history,roundId(cfg),!closed$1(cfg,now()),a.id,a.current):[];
   const d=catalog$1(a.personal,a.stats,a.extra,all);
   return {
    display:a.display,d,all,results,profiles:tab==='rank'&&hub.open?visibleProfiles(a,all,d):{},
    now:activeDays(a.personal.asistencia,today),pending:a.personal.asistencia?.dia!==today,
    problem:a.failed||!online?offline$1:''
   };
  }
  function paint$1(){
   const a=account$1;
   if(!a)return;
   const data=model(a);
   const identity=renderIdentity(a,data.d);
   editor.refresh(data.d);
   const loading=!a.profileReady||!a.statsReady||a.ready.size!==3;
   document.getElementById('profileOpen').disabled=loading;
   root.getElementById('editHero').disabled=loading;
   panel.querySelector('#paValue').textContent=a.ready.size===3?data.d.total+' PA':a.failed?'—':'…';
   panel.querySelector('.pa-info').textContent=data.problem;
   if(!hub.open)return;
   root.getElementById('editHero').innerHTML=identity;
   const focused=root.activeElement?.dataset.go;
   draw$1(root,tab,data);
   if(sheet.open){
     const content=sheetContent(detail,data);
     if(content)root.getElementById('inside').innerHTML=content;
     else sheet.close();
   }
   if(focused&&!root.activeElement?.dataset.go)
     [...root.querySelectorAll('[data-go]')].find(b=>b.dataset.go===focused&&b.getClientRects().length)?.focus({preventScroll:true});
  }
  function schedule$1(){
   if(queued)return;
   queued=true;
   queueMicrotask(()=>{queued=false;paint$1();});
  }
  function choose(key){
   if(!account$1||!key)return;
   if(key==='profile'){editor.open(account$1,model(account$1).d);return}
   if(key==='checkin'){root.getElementById('attendance').scrollIntoView({block:'start'});root.querySelector('#attendance button').focus({preventScroll:true});return}
   if(key==='close'){(sheet.open?sheet:hub).close();return}
   if(['cup','medals','summary','rank'].includes(key)){
     if(sheet.open)sheet.close();
     tab=key;
     if(!hub.open){
       root.querySelectorAll('.pics i').forEach((node,i)=>{
         const image=document.querySelectorAll('#grid .card img')[[2,35,40][i]];
         if(image&&!node.firstChild){const copy=new Image();copy.alt='';copy.src=image.src;node.append(copy);}
       });
       hub.showModal();document.body.classList.add('pa-open');
     }
     watchRanking();hub.scrollTop=0;paint$1();return;
   }
   const content=sheetContent(key,model(account$1));
   if(!content)return;
   detail=key;
   sheet.classList.toggle('wide',key.startsWith('chronicle-'));
   root.getElementById('inside').innerHTML=content;
   if(!sheet.open)sheet.showModal();
   sheet.scrollTop=0;
  }
  function clicked(e){choose(e.target.closest('[data-go]')?.dataset.go);}
  root.addEventListener('click',clicked);
  panel.addEventListener('click',clicked);
  for(const dlg of [hub,sheet])dlg.addEventListener('click',e=>{
   if(e.target!==dlg)return;
   const r=dlg.getBoundingClientRect();
   if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dlg.close();
  });
  hub.addEventListener('close',()=>{if(!hub.open){document.body.classList.remove('pa-open');watchRanking();}});
  sheet.addEventListener('close',()=>{if(!sheet.open){detail='';root.getElementById('inside').replaceChildren();}});
  function visit(){
   const a=account$1;
   if(!a||!online||!cfg||cfg.mantenimiento||a.busy||document.hidden||!a.ready.has('personal')||a.personal.asistencia?.dia>=clanDay(now()))return;
   a.busy=true;
   roundWrite(db,async()=>{
     if(account$1!==a||document.hidden||!online||cfg?.mantenimiento)return;
     const time=now();
     return markVisit(db,a.id,clanDay(time),time);
   }).then(()=>{if(account$1===a){a.failed=a.ready.size!==3&&a.denied;schedule$1();}}).catch(()=>{
     if(account$1!==a)return;
     a.failed=true;schedule$1();
     clearTimeout(a.retry);a.retry=setTimeout(visit,12000);
   }).finally(()=>{a.busy=false;});
  }
  onValue(ref(db,'.info/connected'),snap=>{online=snap.val()===true;schedule$1();if(online)visit();});
  function resume(){if(account$1&&!document.hidden){schedule$1();visit();}}
  document.addEventListener('visibilitychange',resume);
  window.addEventListener('pageshow',resume);
  let checked='';
  function interacted(e){
   if(!account$1||!e.isTrusted||document.hidden)return;
   const today=clanDay(now());
   if(checked!==today){checked=today;resume();}
  }
  document.addEventListener('pointerdown',interacted,{passive:true});
  document.addEventListener('keydown',interacted);
  function configureActivity(next){cfg=next;visit();schedule$1();}
  function releaseActivity(){
   const a=account$1;account$1=null;checked='';
   editor.close();releaseRank(a);
   document.getElementById('upAvatar').textContent='?';
   document.getElementById('upTitle').textContent='';
   root.getElementById('editHero').replaceChildren();
   if(a){clearTimeout(a.retry);a.stops.forEach(stop=>stop());}
   if(sheet.open)sheet.close();
   if(hub.open)hub.close();
   panel.replaceChildren();
   for(const key of ['view','attendance','inside'])root.getElementById(key).replaceChildren();
   root.querySelector('h1').textContent='';
   root.querySelector('.score').replaceChildren();
   root.getElementById('seasonQuick').replaceChildren();
  }
  function connectActivity(id,display,notify){
   if(account$1?.id===id)return;
   releaseActivity();
   const a=account$1={id,display,stats:{},extra:{},personal:{},current:{},history:{},profiles:{},profile:{},stops:[],ready:new Set()};
   a.checks=new Map();
   panel.innerHTML=entry();
   a.stops.push(onValue(ref(db,'actividad/perfiles/'+id),snap=>{
     if(account$1===a){a.profileReady=true;a.profile=snap.val()||{};schedule$1();}
   },()=>{if(account$1===a){a.profile={};notify(offline$1,'error');schedule$1();}}));
   for(const [key,path] of [['personal','personal/'+id],['current','actual/'+id],['history','historial']]){
     a.stops.push(onValue(ref(db,'actividad/'+path),snap=>{
       if(account$1!==a)return;
       const value=snap.val()||{};
       if(key==='personal'&&a.ready.has(key)){
         if(count(value.s)>count(a.personal.s))notify(local('¡Triple visión!','Triple Vision!','获得三重预见勋章！')+' ×'+value.s,'oracle','triple-vision');
         if(count(value.g)>count(a.personal.g))notify(local('¡Voto ganador!','Winning Vote!','获得押中冠军勋章！')+' ×'+value.g,'badge','voto-ganador');
         if(count(value.doble)>count(a.personal.doble))notify(local('¡Doble intuición!','Double Intuition!','双重直觉！')+' ×'+value.doble,'badge','doble-intuicion');
         if(count(value.rng)>count(a.personal.rng))notify(local('BENDITO RNG!','BLESSED RNG!','骰运天降！')+' ×'+value.rng,'badge','bendito-rng');
       }
       a[key]=value;a.ready.add(key);schedule$1();
       if(key==='personal')visit();
     },()=>{if(account$1===a){a.denied=true;a.failed=true;schedule$1();}}));
   }
   schedule$1();
  }
  function refreshActivity(stats,extra,clan,ready){
   if(account$1){account$1.stats=stats;account$1.extra=extra;account$1.clan=clan;account$1.statsReady=ready;schedule$1();}
  }

  // Algunos visores móviles restringen el almacenamiento a la pestaña actual.
  function storage(name) {
    const memory = new Map();
    let native;
    try {
      native = window[name];
      native.setItem('axcend_storage_probe','1');
      native.removeItem('axcend_storage_probe');
    } catch { native = null; }
    return {
      getItem(key) {
        try { if (native) return native.getItem(key); } catch { native = null; }
        return memory.get(key) ?? null;
      },
      setItem(key,value) {
        memory.set(key,String(value));
        try { native?.setItem(key,String(value)); } catch { native = null; }
      },
      removeItem(key) {
        memory.delete(key);
        try { native?.removeItem(key); } catch { native = null; }
      }
    };
  }
  const preferences = storage('localStorage');
  const session = storage('sessionStorage');
  async function pinDigest(text) {
    if (!globalThis.crypto?.subtle) return window.sha256(text);
    const bytes = await crypto.subtle.digest('SHA-256',new TextEncoder().encode(text));
    return Array.from(new Uint8Array(bytes),b=>b.toString(16).padStart(2,'0')).join('');
  }

  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const active = new Set();

  function animate(element, frames, duration) {
    if (!element?.animate || reducedMotion.matches || document.hidden) return;
    const animation = element.animate(frames, {duration, easing:'cubic-bezier(.2,.75,.24,1)'});
    active.add(animation);
    const done = () => active.delete(animation);
    animation.addEventListener('finish', done, {once:true});
    animation.addEventListener('cancel', done, {once:true});
    return animation;
  }
  reducedMotion.addEventListener('change', () => {
    if (reducedMotion.matches) for (const animation of active) animation.cancel();
  });

  // La ceremonia empieza al ver el podio; las actualizaciones de datos conservan su tarjeta.
  let releasePodium;
  function stopWatchingAward() { releasePodium?.(); releasePodium = null; }
  function presentAward(card, key) {
    stopWatchingAward();
    if (session.getItem('woofia_award_seen') === key) return;
    let inView = !('IntersectionObserver' in window);
    const overlays = document.querySelectorAll('dialog,[role="dialog"],#diceOverlay,#maintenanceOverlay,#lightbox');
    const reveal = () => {
      if (!inView || !card.isConnected || document.hidden || [...overlays].some(el => el.getClientRects().length)) return;
      stopWatchingAward();
      session.setItem('woofia_award_seen', key);
      if (reducedMotion.matches) return;
      const settle = event => {
        if (event.animationName !== 'award-sheen') return;
        card.classList.remove('awarding');
        card.removeEventListener('animationend', settle);
        card.removeEventListener('animationcancel', settle);
      };
      card.addEventListener('animationend', settle);
      card.addEventListener('animationcancel', settle);
      card.classList.add('awarding');
    };
    const covers = new MutationObserver(reveal);
    overlays.forEach(el => covers.observe(el,{attributes:true,attributeFilter:['class','style','open']}));
    const viewport = inView ? null : new IntersectionObserver(entries => {
      inView = entries[entries.length-1].intersectionRatio >= .15;
      reveal();
    }, {threshold:.15});
    document.addEventListener('visibilitychange',reveal);
    releasePodium = () => {
      viewport?.disconnect();
      covers.disconnect();
      document.removeEventListener('visibilitychange',reveal);
    };
    viewport?.observe(card);
    reveal();
  }

  // Las frases dependen de la ronda y del momento del juego, nunca del personaje.
  const lines = {
    start:[tr("¿Te animás a romper el hielo con la lengua?"), tr("Ese vidrio pide un lengüetazo. ¿Quién se atreve?"), tr("Acercate un poquito. El primer movimiento es tuyo.")],
    waiting:[tr("¿Te quedaste con ganas de seguir lamiendo a este macho? Mañana te espera acá."), tr("Guardate esas ganas para mañana. Él sabe esperarte."), tr("Por hoy lo dejaste con la intriga. Mañana tienen otra cita.")],
    ready:[tr("Todavía te queda lengua para otra pasada. ¿Seguís o te la jugás?"), tr("Ese vidrio aguanta otra pasada. ¿Y vos?"), tr("Te guardaste un lengüetazo. Qué lindo momento para usarlo.")],
    finalists:[tr("Quedan tres. Si te quedaste con ganas, mañana podés limpiar más."), tr("Podés decir su nombre hoy o seguir lamiendo mañana."), tr("Llegaste a los tres finalistas. Mañana ese vidrio vuelve a ser tuyo.")],
    final:[tr("Ya quedó impecable. Ahora decime su nombre."), tr("A esta altura ya hay confianza. ¿Cómo se llama?"), tr("Lo tenés frente a vos. ¿Te animás a decir su nombre?")],
    missed:[tr("Ese nombre no era. Mañana tenés revancha, si te animás."), tr("Te hiciste desear. Volvé mañana a probar con otro nombre."), tr("Hoy te dejó con la duda. Mañana podés volver a jugártela.")],
    solved:[tr("Lo tenías en la punta de la lengua."), tr("Con que ya se conocían… Bien jugado."), tr("Te acordaste de su nombre. Eso suma puntos.")]
  };
  function shadowVoice(token, passes, balance, solved=false, missed=false) {
    const mood=solved?'solved':missed?'missed':glassIsClean(passes)?'final':passes===openingPasses && !balance?'finalists':passes===0 && balance?'start':balance?'ready':'waiting';
    let seed=passes;
    for(const ch of String(token)) seed=(Math.imul(seed,31)+ch.charCodeAt(0))>>>0;
    return lines[mood][seed%lines[mood].length];
  }

  const glass=document.getElementById('shadowCanvas').parentElement;
  const cheer=document.createElement('div');
  cheer.className='shadow-cheer'; cheer.hidden=true; cheer.setAttribute('aria-hidden','true');
  const ribbon=document.createElement('strong');
  ribbon.className='shadow-ribbon';
  ribbon.textContent=tr("Logro Obtenido");
  cheer.append(ribbon);
  const colors=['#ffcc66','#79efde','#fff4d3','#d0ee64'];
  for(let i=0;i<16;i++) {
    const piece=document.createElement('i');
    piece.style.setProperty('--lane',(5+(i*37)%90)+'%');
    piece.style.setProperty('--drift',((i%2?1:-1)*(12+(i*13)%38))+'px');
    piece.style.setProperty('--delay',(i%5)*65+'ms');
    piece.style.setProperty('--spin',((i%2?1:-1)*(105+i*17))+'deg');
    piece.style.setProperty('--paper',colors[i%colors.length]);
    cheer.append(piece);
  }
  glass.append(cheer);
  const speech=document.createElement('blockquote');
  speech.className='shadow-speech';speech.hidden=true;
  const victoryLines = new Map([
    ['Hakui',tr("En verdad que te gusta lamer mis patitas~")],
    ['Invisible Man',tr("Y dime.. a que sabe el CUM invisible?~")]
  ]);
  glass.closest('figure').append(speech);
  const reward=document.getElementById('shadowBoyfriend');
  glass.closest('figure').append(reward);
  speech.setAttribute('aria-live','polite');
  function showCharacterSpeech(solved,name,extras) {
    reward.hidden=extras!==extraLines.length;
    speech.hidden=!solved && !extras;
    speech.textContent=extraLines[extras-1] || (solved ? (victoryLines.get(name) || tr("Así que te gusta lamer CUM~")) : '');
  }

  let timeout=0;
  function endCheer() { clearTimeout(timeout);cheer.hidden=true; }
  function celebrateShadow() {
    if (document.hidden || !glass.getClientRects().length) return;
    endCheer();cheer.hidden=false;
    timeout=setTimeout(endCheer,reducedMotion.matches?2500:2800);
  }

  // Dos filtros de caja separables suavizan el retrato sin depender de filtros CSS o del navegador.
  function blurAxis(source, target, radius, width, height, vertical) {
    const lines=vertical?width:height, length=vertical?height:width;
    const stride=vertical?width*4:4, divisor=radius*2+1;
    for(let line=0;line<lines;line++) {
      const start=vertical?line*4:line*width*4;
      let r=0,g=0,b=0;
      for(let offset=-radius;offset<=radius;offset++) {
        const i=start+Math.min(length-1,Math.max(0,offset))*stride;
        r+=source[i]; g+=source[i+1]; b+=source[i+2];
      }
      for(let pos=0;pos<length;pos++) {
        const i=start+pos*stride;
        target[i]=r/divisor; target[i+1]=g/divisor; target[i+2]=b/divisor; target[i+3]=255;
        const left=start+Math.max(0,pos-radius)*stride;
        const right=start+Math.min(length-1,pos+radius+1)*stride;
        r+=source[right]-source[left]; g+=source[right+1]-source[left+1]; b+=source[right+2]-source[left+2];
      }
    }
  }

  function softenPortrait(original,destination,radius) {
    const {width,height}=original;
    const result=destination.createImageData(width,height);
    const scratch=new Uint8ClampedArray(original.data.length);
    blurAxis(original.data,scratch,radius,width,height,false);
    blurAxis(scratch,result.data,radius,width,height,true);
    blurAxis(result.data,scratch,radius,width,height,false);
    blurAxis(scratch,result.data,radius,width,height,true);
    destination.putImageData(result,0,0);
  }

  const portraits = new Map(JSON.parse(document.getElementById('shadowPortraits').textContent));
  const W$1 = 256, H$1 = 568;
  const plate = document.getElementById('shadowCanvas');
  plate.width = W$1; plate.height = H$1;
  const ctx = plate.getContext('2d');
  const coat = document.createElement('canvas');
  coat.width = W$1; coat.height = H$1;
  const ink = coat.getContext('2d',{willReadFrequently:true});
  const surface = document.createElement('canvas');
  surface.width=W$1; surface.height=H$1;
  const g=surface.getContext('2d');

  // La base es opaca incluso entre las gotas. Sólo los trazos de las pistas la perforan.
  function layer(edge, top, bottom, glow) {
    const path = new Path2D();
    path.moveTo(-10,-10); path.lineTo(410,-10);
    edge(path); path.closePath();
    const fill=g.createLinearGradient(0,0,110,bottom);
    fill.addColorStop(0,top); fill.addColorStop(.72,'#f6f4ee'); fill.addColorStop(1,glow);
    g.save(); g.fillStyle=fill; g.shadowColor='#4d677360';g.shadowBlur=9;g.shadowOffsetY=5;g.fill(path);g.restore();
    g.strokeStyle='#ffffffb3';g.lineWidth=2;g.stroke(path);
  }
  function makeSurface() {
    const base=g.createLinearGradient(0,0,400,500);
    base.addColorStop(0,'#c3d2d1');base.addColorStop(.45,'#fff9eb');base.addColorStop(1,'#a8bdc1');
    g.fillStyle=base;g.fillRect(0,0,400,500);
    layer(p=>{
      p.lineTo(410,375);p.bezierCurveTo(358,324,328,383,304,414);
      p.bezierCurveTo(281,444,280,482,256,477);p.bezierCurveTo(231,472,260,427,235,420);
      p.bezierCurveTo(194,404,165,456,136,434);p.bezierCurveTo(103,411,72,452,-10,469);
    },'#fdfcf4',480,'#d6dede');
    layer(p=>{
      p.lineTo(410,247);p.bezierCurveTo(353,198,311,252,288,275);
      p.bezierCurveTo(268,298,281,349,256,355);p.bezierCurveTo(227,361,251,296,221,299);
      p.bezierCurveTo(178,303,165,345,126,334);p.bezierCurveTo(74,316,71,373,-10,390);
    },'#fbf8ec',365,'#dfe5e0');
    layer(p=>{
      p.lineTo(410,102);p.bezierCurveTo(345,116,322,82,278,109);
      p.bezierCurveTo(225,138,236,193,205,185);p.bezierCurveTo(184,179,203,150,183,148);
      p.bezierCurveTo(151,142,138,203,103,202);p.bezierCurveTo(61,202,70,251,45,258);
      p.bezierCurveTo(17,266,36,224,-10,245);
    },'#fffdf4',254,'#dce5e2');
    // Un pliegue más corto cerca del borde deja visible la curva de la capa inferior.
    layer(p=>{
      p.lineTo(410,27);p.bezierCurveTo(372,20,357,34,340,39);
      p.bezierCurveTo(315,47,292,28,271,37);p.bezierCurveTo(252,44,252,61,238,62);
      p.bezierCurveTo(225,63,229,43,217,44);p.bezierCurveTo(197,46,184,78,155,76);
      p.bezierCurveTo(122,73,111,61,91,78);p.bezierCurveTo(76,90,76,105,61,108);
      p.bezierCurveTo(45,110,49,87,33,88);p.bezierCurveTo(17,90,8,101,-10,99);
    },'#fffef8',112,'#e0e6e2');
    // Reflejos alargados y gotas pequeñas dan volumen al glaseado.
    for(const [x,y,rx,ry,angle] of [[85,64,65,7,-.24],[263,63,34,4,-.20],[112,254,34,4,-.28],[294,380,21,3,-.38]]){
      g.save();g.translate(x,y);g.rotate(angle);g.scale(rx,ry);
      const shine=g.createRadialGradient(0,0,0,0,0,1);
      shine.addColorStop(0,'#ffffffd9');shine.addColorStop(.5,'#ffffff70');shine.addColorStop(1,'#ffffff00');
      g.fillStyle=shine;g.fillRect(-1,-1,2,2);g.restore();
    }
    for(const [x,y,r] of [[336,147,7],[349,136,3],[73,290,4],[104,398,7],[319,445,4]]){
      g.save();g.translate(x,y);g.rotate(-.4);g.scale(1,.65);
      const bead=g.createRadialGradient(-r*.3,-r*.5,.5,0,0,r);
      bead.addColorStop(0,'#ffffff');bead.addColorStop(.45,'#fbfaf0');bead.addColorStop(1,'#b6c6c6');
      g.fillStyle=bead;g.beginPath();g.arc(0,0,r,0,Math.PI*2);g.fill();g.restore();
    }
    g.lineCap='round';
    for (const [x,y,l] of [[42,218,22],[204,157,11],[255,316,20],[254,447,12],[331,230,13]]) {
      g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+4,y+l*.45,x-2,y+l);
      g.strokeStyle='#ffffffd4';g.lineWidth=4;g.stroke();
    }
  }
  if (g) {
    g.scale(W$1/400,H$1/500);
    makeSurface();
  }
  function hole(x,y,index,amount) {
    if (!amount) return;
    const {length,thickness}=passStyles[index];
    const direction=index%2?-1:1;
    const at=t=>[x-length+t*length*2,y+direction*(14-28*t)-Math.sin(Math.PI*t)*8];
    ink.fillStyle='#000';
    for(let k=0;k<=36;k++) {
      const t=amount*k/36,[a,b]=at(t);
      const radius=thickness*(.28+.23*Math.sin(Math.PI*t)) * Math.min(1,amount*5);
      ink.beginPath();ink.arc(a,b,radius,0,Math.PI*2);ink.fill();
    }
    return at(amount);
  }
  const coverage=document.getElementById('shadowCoverage');
  function reportClean(percent) {
    const label=percent+tr(" % limpio");
    if(coverage.textContent!==label) coverage.textContent=label;
  }
  function cleanPercent() {
    const pixels=ink.getImageData(0,0,W$1,H$1).data;
    let covered=0;
    for(let i=3;i<pixels.length;i+=4) covered+=pixels[i];
    return covered ? Math.min(99,Math.round(100*(1-covered/(255*W$1*H$1)))) : 100;
  }

  // Las franjas se unen de abajo hacia arriba. El último barrido alcanza las cuatro esquinas.
  function wipeTo(bands,progress,fromLeft) {
    if(bands<=0 || progress<=0) return;
    const top=H$1*(1-Math.min(bands,sweepBands)/sweepBands);
    const edge=x=>top + 9*Math.sin(x/W$1*Math.PI*2+.3) - 5*Math.sin(x/W$1*Math.PI*3);
    ink.save();
    if(progress<1) {
      const width=W$1*progress;
      ink.beginPath();ink.rect(fromLeft?0:W$1-width,0,width,H$1);ink.clip();
    }
    if(bands>=sweepBands) ink.clearRect(0,0,W$1,H$1);
    else {
      ink.beginPath();ink.moveTo(0,H$1);ink.lineTo(0,edge(0));
      for(let x=8;x<=W$1;x+=8) ink.lineTo(x,edge(x));
      ink.lineTo(W$1,H$1);ink.closePath();ink.fill();
    }
    ink.restore();
  }
  const softened=document.createElement('canvas');
  softened.width=W$1;softened.height=H$1;
  const buffer=softened.getContext('2d',{willReadFrequently:true});
  let original=null,blurRadius=0;
  function paintPortrait(target,image,width,height){
    const scale=Math.min(width/image.naturalWidth,height/image.naturalHeight);
    target.drawImage(image,(width-image.naturalWidth*scale)/2,(height-image.naturalHeight*scale)/2,image.naturalWidth*scale,image.naturalHeight*scale);
  }
  let version=0, raf=0, cachedSource='', portrait=null, ready=false, repaint=()=>{};
  // Acerca cada pasada a una zona visible del nuevo splash si hay margen transparente.
  function cluePoints(pixels, details) {
    return details.map(([x,y])=>{
      const tx=x*W$1/100, ty=y*H$1/100;
      let best=Infinity, point=[x,y];
      for(let row=3;row<H$1;row+=6) for(let col=3;col<W$1;col+=6) {
        if(pixels.data[(row*W$1+col)*4+3]<200) continue;
        const distance=(col-tx)**2+(row-ty)**2;
        if(distance<best) {best=distance;point=[col*100/W$1,row*100/H$1];}
      }
      return point;
    });
  }
  let alpha=null, points=[], pointsEdition=null;
  function drawGlass(name, count, solved, sweep=false, edition=2, extras=0) {
    const src=portraits.get(name) || '';
    const ticket=++version;
    showCharacterSpeech(solved,name,extras);
    coverage.dataset.count=String(count);
    if(!solved || src!==cachedSource) endCheer();
    cancelAnimationFrame(raf);
    const tongue=document.getElementById('glassTongue');
    tongue.hidden=true;
    if (!ctx || !ink || !g || !buffer) return;
    if (src!==cachedSource) {
      cachedSource=src;ready=false;portrait=null;
      original=null;alpha=null;pointsEdition=null;blurRadius=0;
      if (src) {
        const image=new Image(); portrait=image;
        image.onload=()=>{
          if(portrait!==image) return;
          buffer.clearRect(0,0,W$1,H$1);
          paintPortrait(buffer,image,W$1,H$1);
          alpha=buffer.getImageData(0,0,W$1,H$1);
          buffer.save();buffer.globalCompositeOperation='destination-over';
          buffer.fillStyle='#20272d';buffer.fillRect(0,0,W$1,H$1);buffer.restore();
          original=buffer.getImageData(0,0,W$1,H$1);
          ready=true;repaint();
        };
        image.onerror=()=>{if(portrait===image) cachedSource='';};
        image.src=src;
      }
    }
    function paint(progress=1) {
      if(ticket!==version) return;
      ctx.fillStyle='#20272d';ctx.fillRect(0,0,W$1,H$1);
      if (ready && (solved || (glassIsClean(count) && progress===1))) {
        ctx.putImageData(original,0,0);reportClean(100);return;
      }
      if (ready && original && count>0) {
        if(count>openingPasses) ctx.putImageData(original,0,0);
        else {
          const radius=passStyles[count-1].blur;
          if (blurRadius!==radius) {
            softenPortrait(original,buffer,radius);
            blurRadius=radius;
          }
          ctx.drawImage(softened,0,0);
        }
      }
      ink.globalCompositeOperation='source-over';ink.clearRect(0,0,W$1,H$1);ink.drawImage(surface,0,0);
      ink.globalCompositeOperation='destination-out';ink.strokeStyle='#000';
      if(alpha && pointsEdition!==edition) {
        points=cluePoints(alpha,stages(name,edition));pointsEdition=edition;
      }
      ink.save();ink.scale(W$1/400,H$1/500);
      for(let i=0;ready && i<count && i<points.length;i++) {
        const tip=hole(points[i][0]*4,points[i][1]*5,i,i===count-1?progress:1);
        if (tip && progress<1 && i===count-1) {
          tongue.hidden=false;tongue.style.left=(tip[0]/4)+'%';tongue.style.top=(tip[1]/5)+'%';
        }
      }
      ink.restore();
      if (count>openingPasses) {
        const band=count-openingPasses, fromLeft=band%2===1;
        wipeTo(band-1,1,fromLeft);
        wipeTo(band,progress,fromLeft);
        if (progress<1) {
          tongue.hidden=false;
          tongue.style.left=(100*(fromLeft?progress:1-progress))+'%';
          tongue.style.top=band>sweepBands?'50%':(100*(1-(band-.5)/sweepBands))+'%';
        }
      }
      ctx.drawImage(coat,0,0);
      if(progress===1) reportClean(count ? cleanPercent() : 0);
    }
    repaint=()=>paint(1);
    if (!sweep || reducedMotion.matches || !count || solved || document.hidden) { paint(); return; }
    const start=performance.now();
    const tick=time=>{
      if(ticket!==version) return;
      const t=reducedMotion.matches?1:Math.max(0,Math.min(1,(time-start)/620));
      paint(1-(1-t)**2);
      if(t<1) raf=requestAnimationFrame(tick);else tongue.hidden=true;
    };
    paint(0);raf=requestAnimationFrame(tick);
  }

  const byId=id=>document.getElementById(id);
  const dialog$1=byId('shadowDialog'), guess=byId('shadowGuess');
  let user='', token='', answer='', data=null, connected$1=false, loaded=false, readError$1=false;
  let config=null, closed=false, localSweep=0, listKey='';
  let binding=0, unsubscribe$1, busy=false, returnToGame=false, note='', day='', lastGlass='', previousCount=0;

  const hasBoyFriend=()=>data?.boyfriend===true;
  const shadowMarks=()=>certificateTotal(data);
  function say(text){ const el=byId('shadowStatus'); if(el.textContent!==text) el.textContent=text; }
  function refresh() {
    day=clanDay(now());closed=shadowClosed(config,now());
    const play=personalCase(data,token);
    const won=Boolean(play.acertado), n=play.pistas || 0;
    const limit=reserveLimit(config), amount=dailyAmount(config);
    const reserve=dailyReserve(data,day,limit,amount);
    const bonus=bonusLicks(data);
    const balance=reserve.dia===day ? (reserve.saldo || bonus) : 0;
    const extras=play.extras || 0, finished=extras>=extraLines.length;
    const missed=data?.ultimoFallo>=day;
    const online=connected$1 && navigator.onLine!==false;
    const canAct=user && token && loaded && online && !closed && !busy;
    byId('shadowTeaserState').textContent=closed?(won?tr("Resuelto · Ronda cerrada"):tr("Ronda cerrada")):won?tr("Misterio resuelto"):missed?tr("Volvé mañana"):n?tr("Seguir investigando"):tr("Jugar al misterio");
    recordVisit(reserve);
    if(!dialog$1.open) return;
    byId('shadowDailyInfo').textContent=local(
      'Cada día que entrás sumás '+(amount===1?'un lengüetazo':amount+' lengüetazos')+' hasta el tope de tu reserva. Detrás de tanto CUM~ hay alguien… ¿te animás a adivinar quién?',
      'Sign in each day for '+amount+(amount===1?' lick':' licks')+', up to your limit. Someone’s hiding behind all that CUM~ Can you guess who?',
      '每天登录可获得 '+amount+' 次舔舐机会，存满为止。有人藏在这么多精液后面～猜猜是谁？'
    );
    byId('shadowLogin').hidden=Boolean(user);
    byId('shadowRetry').hidden=!readError$1;
    byId('shadowPlay').hidden=!user;
    byId('shadowForm').hidden=!user || won;
    byId('shadowSolved').hidden=!won;
    paintChampionName(byId('shadowAnswer'),won?answer:'');
    const total=shadowMarks(), certificate=byId('shadowCertificate');
    const earned=won && total>0 && total%certificateSize===0;
    certificate.hidden=!earned;
    certificate.textContent=earned ? tr("Medalla obtenida · ")+certificateName+' ×'+(total/certificateSize) : '';
    const edition=editionOf(config), threshold=finalistAt(play,edition), shortlist=n>=threshold;
    byId('shadowVoice').textContent=shadowVoice(token,n,balance,won,missed);
    byId('shadowGuessLabel').textContent=shortlist?tr("¿Cuál de los tres finalistas es?"):tr("¿A quién reconocés?");
    const optionsKey=JSON.stringify([token,answer,edition,shortlist]);
    if(listKey!==optionsKey){
      const previousChoice=guess.value;
      listKey=optionsKey;
      guess.replaceChildren(new Option(tr("Elegí un personaje…"),''));
      if(token) {
        const choices=suspects(token,answer,edition,n,threshold,catalogFor(config));
        for(const name of choices) guess.add(new Option(championName(name),name));
        if(choices.includes(previousChoice)) guess.value=previousChoice;
      }
    }
    byId('shadowBalance').textContent=user && loaded && online ? tr("Tu reserva · ")+reserve.saldo+' / '+limit+(bonus?' · +'+bonus+tr(" de Admin"):'') : '';
    byId('shadowLick').disabled=!canAct || !balance || finished;
    byId('shadowLickText').textContent=finished?tr("Pasadas completadas"):!balance?tr("Reserva agotada"):fullyRevealed(play)?tr("Dar otra pasada"):tr("Dar un lengüetazo");
    for (const option of guess.options) {
      if(!option.value) continue;
      const ruledOut=Boolean(play.descartados?.[normalized(option.value)]);
      if(option.disabled!==ruledOut) {
        option.disabled=ruledOut;
        option.textContent=championName(option.value)+(ruledOut?tr(" · descartado"):'');
      }
      if(ruledOut && option.selected) guess.value='';
    }
    guess.disabled=!canAct || won || missed;
    byId('shadowSend').disabled=guess.disabled || !guess.value;
    byId('shadowMeter').textContent=won?tr("Identidad revelada"):passLabel(n);
    byId('shadowFigure').classList.toggle('revealed',won);
    const previous=config?.sombra?.anterior;
    byId('shadowPrevious').hidden=!previous;
    byId('shadowPrevious').textContent=previous?tr("Misterio anterior · ")+championName(previous):'';
    const canvas=byId('shadowCanvas');
    canvas.setAttribute('aria-label',won?tr("Retrato de ")+championName(answer):tr("Vidrio cubierto de glaseado blanco. ")+n+tr(" pasadas."));
    const glassKey=JSON.stringify([user,token,answer,n,won,edition,extras]);
    if(glassKey!==lastGlass){
      const sweep=localSweep===n && n>0 && lastGlass!=='' && n===previousCount+1;
      if(sweep) localSweep=0;
      if(sweep && matchMedia('(max-width:560px)').matches) dialog$1.scrollTop=0;
      lastGlass=glassKey;previousCount=n;
      drawGlass(answer,n,won,sweep,edition,extras);
    }
    const info = !token?tr("Esperando los datos de la ronda."): !user?tr("Ingresá con tu cuenta del clan para jugar."):
      readError$1?tr("No se pudo leer tu progreso."): !online?tr("Sin conexión. Volvé a conectarte para jugar."):
      !loaded?tr("Consultando tu progreso…"):busy?tr("Guardando…"):closed && !won?tr("La ronda está cerrada. Tu progreso queda guardado."):note || (finished?tr("Completaste las cinco pasadas extra de esta ronda."):won?tr("Identidad descubierta. Podés seguir usando tu reserva con este personaje."):
      missed?tr("Hoy no acertaste. Podés volver a responder mañana."):
      glassIsClean(n)?(balance?tr("El vidrio está limpio. Otra pasada usa un lengüetazo de tu reserva. Podés responder ahora."):tr("El vidrio está limpio. Podés responder ahora.")):!balance?local("Mañana se recarga tu reserva. Hoy todavía podés responder.", "Come back tomorrow for more licks. You can still guess today.", "明天登录可补充次数。今天仍可回答。"):tr("Podés responder aunque todavía no hayas usado la reserva."));
    say(info);
  }
  let claiming=false, retryVisit=0;
  function recordVisit(projected) {
    if (claiming || !config || !user || !loaded || !connected$1 || !navigator.onLine || document.hidden ||
        sameReserve(data?.reserva,projected) || Date.now()<retryVisit) return;
    const who=user, generation=binding;
    claiming=true;
    roundWrite(db,async()=>{
      if (generation!==binding || document.hidden) return;
      const [account,settings]=await Promise.all([get(ref(db,'usuarios/'+who)),get(ref(db,'config'))]);
      if (generation!==binding || !settings.exists() || !account.child('pin_hash').exists()) return;
      const state=account.child('sombra').val();
      const updated=dailyReserve(state,clanDay(now()),reserveLimit(settings.val()),dailyAmount(settings.val()));
      if (sameReserve(state?.reserva,updated)) return;
      return {['usuarios/'+who+'/sombra/reserva']:updated};
    }).catch(()=>{retryVisit=Date.now()+30000;}).finally(()=>{
      claiming=false;
      if (generation!==binding) refresh();
    });
  }
  function setShadowRound(cfg) {
    config=cfg;
    const next=cfg?String(roundId(cfg)):'', name=cfg?subject(cfg):'';
    if(cfg?.mantenimiento && dialog$1.open) dialog$1.close();
    if(next!==token || name!==answer) {
      token=next;answer=name;note='';localSweep=0;lastGlass='';
      listKey='';guess.value='';
    }
    refresh();
  }
  function bindUser() {
    unsubscribe$1?.();const generation=++binding;
    loaded=false;readError$1=false;data=null;note='';busy=false;localSweep=0;lastGlass='';retryVisit=0;
    if(user) unsubscribe$1=onValue(ref(db,'usuarios/'+user+'/sombra'),snap=>{
      if(generation!==binding) return;
      const old=shadowMarks(), hadBadge=hasBoyFriend(); data=snap.val();loaded=true;readError$1=false;
      refresh();
      if(shadowMarks()!==old || hasBoyFriend()!==hadBadge) document.dispatchEvent(new Event('shadowmedal'));
    },()=>{
      if(generation!==binding) return;
      readError$1=true;loaded=false;refresh();
    });
    refresh();
  }
  function setShadowAccount(name) {
    name=name || ''; if(name===user) return;
    user=name;
    bindUser();
    if(!user && dialog$1.open) dialog$1.close();
    if(user && returnToGame) { returnToGame=false;open(); }
  }
  function open() {
    if(!dialog$1.open) dialog$1.showModal();
    dialog$1.scrollTop=0;lastGlass='';localSweep=0;note='';refresh();
  }
  async function submit(action) {
    if(!dialog$1.open || busy || !user || !token || !loaded) return;
    const who=user, round=token, portrait=answer, choice=guess.value, generation=binding;
    const localDay=clanDay(now());
    const before=personalCase(data,round);
    const requestedPass=action==='lick' ? (before.pistas || 0)+(before.extras || 0)+1 : 0;
    busy=true;localSweep=requestedPass;note='';refresh();
    try {
      const committed=await roundWrite(db,async()=>{
        const [cfgSnap,account]=await Promise.all([get(ref(db,'config')),get(ref(db,'usuarios/'+who))]);
        const cfg=cfgSnap.val();
        if(user!==who || !account.child('pin_hash').exists()) throw Error(tr("Ingresá de nuevo para jugar."));
        if(!cfg || String(roundId(cfg))!==round || subject(cfg)!==portrait) throw Error(tr("Cambió la ronda. Abrí el nuevo misterio."));
        if(shadowClosed(cfg,now())) throw Error(tr("La ronda ya se cerró."));
        if(cfg.mantenimiento) throw Error(tr("La arena está en mantenimiento."));
        if(clanDay(now())!==localDay) throw Error(tr("Empezó otro día. Volvé a confirmar."));
        const existing=account.child('sombra').val();
        const current=personalCase(existing,round);
        if(requestedPass && ((current.pistas || 0)+(current.extras || 0)!==requestedPass-1 || Boolean(current.acertado)!==Boolean(before.acertado))) throw Error(tr("El progreso cambió. Revisá tu reserva antes de dar otra pasada."));
        const state=act(existing,round,portrait,localDay,action,choice,editionOf(cfg),reserveLimit(cfg),catalogFor(cfg),dailyAmount(cfg));
        return stageMystery(db,{['usuarios/'+who+'/sombra']:state},who,account.val(),round,state,cfg,localDay);
      });
      if(committed && generation===binding && token===round && action==='guess') {
        guess.value='';
        if (choice===portrait && dialog$1.open) celebrateShadow();
      }
    } catch(error) {
      if(generation===binding && token===round) {localSweep=0;note=error.message;}
    } finally {
      if(generation===binding){busy=false;refresh();}
    }
  }
  byId('shadowLaunch').hidden=false;
  byId('shadowLaunch').addEventListener('click',open);
  byId('shadowClose').addEventListener('click',()=>dialog$1.close());
  byId('shadowLogin').addEventListener('click',()=>{
    returnToGame=true;dialog$1.close();byId('btnAbrirLogin').click();
  });
  new MutationObserver(()=>{
    if(returnToGame && byId('loginOverlay').classList.contains('hidden')) returnToGame=false;
  }).observe(byId('loginOverlay'),{attributes:true,attributeFilter:['class']});
  byId('shadowRetry').addEventListener('click',bindUser);
  const lickButton=byId('shadowLick');
  lickButton.addEventListener('keydown',event=>{
    if(event.repeat && (event.key==='Enter' || event.key===' ')) event.preventDefault();
  });
  lickButton.addEventListener('click',()=>{
    if(!lickButton.disabled && dialog$1.open) submit('lick');
  });
  byId('shadowForm').addEventListener('submit', e=>{e.preventDefault();if(!byId('shadowSend').disabled)submit('guess');});
  guess.addEventListener('change',refresh);
  dialog$1.addEventListener('close',()=>{endCheer();lastGlass='';localSweep=0;guess.value='';});
  onValue(ref(db,'.info/connected'),s=>{connected$1=s.val()===true;refresh();});
  window.addEventListener('offline',refresh);
  window.addEventListener('online',refresh);
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)refresh();});
  setInterval(()=>{if(retryVisit && Date.now()>=retryVisit){retryVisit=0;refresh();} if(day!==clanDay(now()) || closed!==shadowClosed(config,now())){note='';refresh();}},1000);

  // Una distribución fija evita saltos de posición al abrir Tema o cambiar de modo.
  function fillMargins() {
    const gutters = document.querySelectorAll('.arena-gutter');
    for (const [side,gutter] of gutters.entries()) {
      const motes = document.createDocumentFragment();
      for (let i=0;i<16;i++) {
        const seed=i+side*17;
        const mote=document.createElement('i');
        mote.style.setProperty('--x',(9+(seed*37)%78)+'%');
        mote.style.setProperty('--y',((i*6.25+(side?2:1))%100)+'%');
        mote.style.setProperty('--size',(5+(seed*7)%20)+'px');
        mote.style.setProperty('--sway',((seed*19)%53-26)+'px');
        mote.style.setProperty('--tilt',((seed*23)%100-50)+'deg');
        mote.style.setProperty('--duration',(10+(seed*3)%13)+'s');
        mote.style.setProperty('--offset',(-1-(seed*1.743)%16)+'s');
        motes.append(mote);
      }
      gutter.append(motes);
    }
  }

  // Paisajes en un encuadre común. Las posiciones son deterministas para que
  // la versión quieta conserve la misma composición que la animada.
  const W = 640, H = 210, tau = Math.PI * 2;
  const stars = Array.from({length:48}, (_, i) => ({
    x: ((i * 257 + 39) % 641), y: ((i * 89 + 23) % 211),
    phase: i * 2.39, size: 1 + (i % 5) * .48
  }));

  function gradient(ctx, top, bottom) {
    const g = ctx.createLinearGradient(0,0,0,H);
    g.addColorStop(0,top); g.addColorStop(1,bottom);
    ctx.fillStyle = g; ctx.fillRect(0,0,W,H);
  }
  function glow(ctx,x,y,r,inner) {
    const g=ctx.createRadialGradient(x,y,0,x,y,r);
    g.addColorStop(0,inner); g.addColorStop(1,'transparent');
    ctx.fillStyle=g; ctx.fillRect(x-r,y-r,r*2,r*2);
  }
  function disc(ctx,x,y,r,color) {
    ctx.fillStyle=color; ctx.beginPath(); ctx.arc(x,y,r,0,tau); ctx.fill();
  }
  function ellipse(ctx,x,y,rx,ry,angle,color,width=1) {
    ctx.strokeStyle=color; ctx.lineWidth=width; ctx.beginPath();
    ctx.ellipse(x,y,rx,ry,angle,0,tau); ctx.stroke();
  }
  function spark(ctx,x,y,r,color) {
    ctx.fillStyle=color; ctx.beginPath(); ctx.moveTo(x,y-r*1.9);
    ctx.quadraticCurveTo(x,y-1,x+r,y); ctx.quadraticCurveTo(x+1,y,x,y+r*1.9);
    ctx.quadraticCurveTo(x,y+1,x-r,y); ctx.quadraticCurveTo(x-1,y,x,y-r*1.9); ctx.fill();
  }
  function ridge(ctx,points,fill,rim) {
    ctx.beginPath(); ctx.moveTo(0,points[0][1]);
    for (const [x,y] of points) ctx.lineTo(x,y);
    if (rim) {ctx.lineWidth=1.5; ctx.strokeStyle=rim; ctx.stroke();}
    ctx.lineTo(W,H); ctx.lineTo(0,H); ctx.closePath(); ctx.fillStyle=fill; ctx.fill();
  }

  // Silueta de mantarraya. El ala varía suavemente con el aleteo.
  function manta(ctx,x,y,scale,t) {
    const lift=6*Math.sin(t*.95);
    ctx.save();ctx.translate(x,y);ctx.rotate(-.13);ctx.scale(scale,scale);
    ctx.beginPath();ctx.moveTo(14,-5);
    ctx.bezierCurveTo(3,-10,-10,-15,-41,-30+lift);
    ctx.quadraticCurveTo(-36,-10,-21,-2);
    ctx.quadraticCurveTo(-11,5,-24,13);
    ctx.quadraticCurveTo(-5,12,10,18);
    ctx.quadraticCurveTo(27,26,38,31-lift);
    ctx.quadraticCurveTo(35,13,24,2);
    ctx.quadraticCurveTo(34,-6,28,-9);
    ctx.quadraticCurveTo(24,-8,22,-6);
    ctx.quadraticCurveTo(20,-11,17,-12);ctx.closePath();
    const wing=ctx.createLinearGradient(-15,-22,18,23);
    wing.addColorStop(0,'#75eee8');wing.addColorStop(.45,'#3298b7');wing.addColorStop(1,'#165d91');
    ctx.fillStyle=wing;ctx.fill();ctx.strokeStyle='#a6fff0c2';ctx.lineWidth=1.15;ctx.stroke();
    ctx.beginPath();ctx.moveTo(-16,4);ctx.bezierCurveTo(-38,7,-46,27,-69,21+lift*.4);
    ctx.strokeStyle='#9deee5bf';ctx.stroke();
    ctx.fillStyle='#c5fff0';for(let i=0;i<7;i++)disc(ctx,6-i*3,-5-i*.95,1.2-i*.08,'#b9f9ea');
    ctx.restore();
  }
  function water(ctx,t) {
    gradient(ctx,'#091d4d','#1979a2');
    glow(ctx,480,62,128,'#56d9ff65');
    // Las curvas agrupadas forman crestas de agua con líneas de espuma.
    for (let band=0; band<4; band++) {
      const level = 60 + band*36;
      const wave=x=>level+16*Math.sin(x/72+t*.36+band*1.45)+8*Math.sin(x/42-t*.21+band);
      const points=[];
      for(let x=0;x<=W;x+=5) points.push([x,wave(x)]);
      ridge(ctx,points,['#165b8a','#156e98','#10567e','#123c65'][band],'#88f3ffba');
      for(let j=1;j<=4;j++){
        ctx.beginPath();
        for(let x=0;x<=W;x+=5) ctx.lineTo(x,wave(x+j*4)+j*(3+j*.55));
        ctx.strokeStyle=j===1?'#9aebff85':'#88d8ff36';ctx.lineWidth=.8;ctx.stroke();
      }
    }
    manta(ctx,393+6*Math.sin(t*.26),62+4*Math.sin(t*.45),.47,t+2);
    manta(ctx,468+10*Math.sin(t*.22),90+6*Math.sin(t*.42),1.03,t);
    for(const [i,p] of stars.slice(0,18).entries()){
      const y=H-((p.y+t*(3+i%4))%(H+14));
      const x=p.x+4*Math.sin(t*.45+p.phase),r=p.size*1.3;
      ellipse(ctx,x,y,r,r,0,'#b7f4ff9e');disc(ctx,x-r*.3,y-r*.45,.8,'#eaffff');
    }
  }
  function fire(ctx,t) {
    gradient(ctx,'#280c26','#b73b3e');glow(ctx,454,155,195,'#ff8b3bcb');
    ridge(ctx,[[0,137],[75,116],[128,126],[229,90],[280,112],[340,87],[377,97],[441,49],[477,59],[528,107],[582,96],[640,110]],'#69243a','#ed777673');
    // La caldera ilumina dos coladas sobre la ladera.
    glow(ctx,447,53,44,'#ff863c78');
    ctx.beginPath();ctx.moveTo(443,50);ctx.lineTo(453,55);ctx.lineTo(451,62);ctx.lineTo(463,66);
    ctx.lineTo(459,74);ctx.lineTo(476,83);ctx.lineTo(481,97);ctx.lineTo(497,108);
    ctx.strokeStyle='#ffa562';ctx.lineWidth=2;ctx.stroke();
    ctx.beginPath();ctx.moveTo(454,64);ctx.lineTo(445,69);ctx.lineTo(449,77);ctx.lineTo(437,86);
    ctx.strokeStyle='#ec684f';ctx.lineWidth=1.4;ctx.stroke();
    for(let i=0;i<9;i++){
      const k=(i/9+t*.12)%1;
      disc(ctx,444+(i%3-1)*19*k,51-30*Math.sin(k*Math.PI),1.6-k,'#ffe1a0');
    }
    ridge(ctx,[[0,169],[106,147],[188,158],[287,133],[360,152],[470,106],[550,128],[640,102]],'#48162d');
    for(let j=0;j<5;j++){
      ctx.beginPath();
      for(let x=0;x<=W;x+=4){const y=171+j*10+16*Math.sin(x/94+j*.36+t*.19)+6*Math.sin(x/34+j*.95);ctx.lineTo(x,y);}
      ctx.strokeStyle=j===1?'#ffce7b':'#fc764d';ctx.lineWidth=j===1?2.7:.9;ctx.stroke();
    }
    for(const p of stars.slice(0,36)){
      const y=H-((p.y+t*(6+p.size*3))%(H+12));
      ctx.save();ctx.translate(p.x+7*Math.sin(t*.65+p.phase),y);ctx.rotate(.32);
      ctx.globalAlpha=.5+.4*Math.sin(t*.77+p.phase);ctx.fillStyle='#ffbf75';
      ctx.fillRect(0,0,p.size*.8,p.size*2.4);ctx.restore();
    }
  }
  function frond(ctx,x,y,length,angle,color) {
    ctx.save();ctx.translate(x,y);ctx.rotate(angle);ctx.scale(length/100,length/100);
    ctx.strokeStyle=color;ctx.fillStyle=color;ctx.lineWidth=1.3;
    ctx.beginPath();ctx.moveTo(0,0);ctx.quadraticCurveTo(6,-54,0,-104);ctx.stroke();
    for(let i=1;i<=9;i++){
      const h=-i*10,span=23*Math.sin(i/10*Math.PI)+4;
      for(const sign of [-1,1]){
        ctx.beginPath();ctx.moveTo(2,h+5);ctx.quadraticCurveTo(sign*span,h+3,sign*span*1.25,h-15);
        ctx.quadraticCurveTo(sign*span*.48,h-13,2,h+5);ctx.fill();
      }
    }
    ctx.restore();
  }
  function wood(ctx,t) {
    gradient(ctx,'#082e35','#28654d');glow(ctx,461,56,125,'#c4f8a58c');
    for(let i=0;i<10;i++){
      ctx.strokeStyle='#204940';ctx.lineWidth=3+i%4;
      ctx.beginPath();ctx.moveTo(i*75-22,0);ctx.lineTo(i*75-45,H);ctx.stroke();
    }
    for(let i=0;i<14;i++) frond(ctx,i*54-12,H+14,58+(i*29)%85,-.68+(i%4)*.35+.022*Math.sin(t+i),'#105447');
    for(let i=0;i<8;i++) frond(ctx,68+i*83,H+24,63+(i*37)%89,-.78+(i%3)*.73+.037*Math.sin(t*.64+i),'#39876a');
    frond(ctx,550,-15,129,2.42+.025*Math.sin(t*.5),'#164c3a');
    frond(ctx,606,H+12,128,-.51+.024*Math.sin(t*.8),'#123d34');
    for(const p of stars.slice(0,24)){
      const x=p.x+10*Math.sin(t*.34+p.phase), y=p.y+7*Math.cos(t*.43+p.phase);
      ctx.globalAlpha=.6+.3*Math.sin(t*.8+p.phase);
      glow(ctx,x,y,4+p.size*1.6,'#e4ffae85');disc(ctx,x,y,1.15,'#edffc7');
    }
    ctx.globalAlpha=1;
  }
  function light(ctx,t) {
    gradient(ctx,'#895025','#f4bc60');glow(ctx,461,82,120,'#ffdc7da6');
    ctx.save();ctx.translate(461,82);ctx.rotate(t*.009);
    for(let i=0;i<36;i++){
      ctx.rotate(tau/36);ctx.beginPath();ctx.moveTo(51,-1);ctx.lineTo(580,-6);ctx.lineTo(580,i%3===0?20:5);ctx.closePath();
      ctx.fillStyle=i%3===0?'#ffeaa347':'#fff4b836';ctx.fill();
    }
    ctx.restore();
    disc(ctx,461,82,36,'#fff2bb');
    for(const r of [43,48,63]) ellipse(ctx,461,82,r,r,0,'#ffedacb0',r===48?2:1);
    ridge(ctx,[[0,152],[116,124],[183,134],[245,99],[285,118],[366,106],[427,135],[516,116],[573,97],[640,110]],'#ad6a36');
    ridge(ctx,[[0,173],[96,155],[182,162],[272,145],[330,158],[442,132],[500,139],[569,117],[640,128]],'#78472d','#fbd387');
    for(const p of stars.slice(0,14)) spark(ctx,p.x,p.y,1.5+1.3*(1+Math.sin(p.phase+t*.76)),'#fff3c3cf');
  }
  function dark(ctx,t) {
    gradient(ctx,'#140b32','#3c215c');glow(ctx,461,92,122,'#9655d6ab');
    for(const p of stars) disc(ctx,p.x,p.y,p.size*.43,'#f0dfffba');
    for(const p of stars.slice(0,9)) spark(ctx,p.x,p.y,1.9+Math.sin(t*.7+p.phase),'#f2d9ff');
    const x=461,y=92;
    disc(ctx,x+3,y-2,40,'#ddb2ff');disc(ctx,x-2,y+1,39,'#22113a');
    for(const r of [55,77,105,126]) ellipse(ctx,x,y,r,r*.27,-.32,'#b47ff090',r===77?1.7:.8);
    for(let i=0;i<3;i++){
      const a=t*(.10+i*.035)+i*2.3,r=[55,77,105][i];
      const u=r*Math.cos(a),v=r*.27*Math.sin(a);
      const px=x+u*Math.cos(-.32)-v*Math.sin(-.32), py=y+u*Math.sin(-.32)+v*Math.cos(-.32);
      glow(ctx,px,py,7,'#cf96ffb0');disc(ctx,px,py,2,'#f5dcff');
    }
  }
  // El emblema del clan se proyecta sobre una arena de líneas de campo.
  const clanBadge = document.querySelector('.clan-key img');
  function axn(ctx,t) {
    gradient(ctx,'#0c1d26','#24423f');
    glow(ctx,448,101,138,'#60daca48');
    const floor=133;
    ctx.lineWidth=.8;ctx.strokeStyle='#67b5ab4f';
    ctx.beginPath();
    for(let x=-700;x<=1250;x+=72){
      ctx.moveTo(388+(x-388)*.09,floor);ctx.lineTo(x,H);
    }
    for(const y of [138,145,156,172,196]){
      ctx.moveTo(0,y);ctx.lineTo(W,y);
    }
    ctx.stroke();
    for(const side of [-1,1]){
      const x=449+side*119;
      ctx.beginPath();ctx.moveTo(x+side*34,0);ctx.lineTo(x-side*4,0);
      ctx.lineTo(448+side*43,148);ctx.closePath();ctx.fillStyle='#7ee8cb0e';ctx.fill();
    }
    const y=139;
    for(const [radius,color] of [[90,'#82dfcb6e'],[78,'#85eadaaa'],[64,'#f8c85fc9']])
      ellipse(ctx,448,y,radius,radius*.16,0,color,1.2);
    for(let i=0;i<14;i++){
      const a=t*.17+i*tau/14;
      disc(ctx,448+90*Math.cos(a),y+14.4*Math.sin(a),i%3===0?1.8:1,'#e0fbad');
    }
    const float=3*Math.sin(t*.75);
    glow(ctx,448,85+float,57,'#f2ce5826');
    if(clanBadge?.naturalWidth) ctx.drawImage(clanBadge,407,40+float,82,82);
    for(const p of stars.slice(0,20)){
      const py=133-(p.y+t*(2+p.size))%116, px=448+(p.x-320)*.57;
      ctx.fillStyle=p.size>2?'#efc562a6':'#77e2d395';
      ctx.fillRect(px,py,1.4,p.size*1.3);
    }
  }

  const scenes={axn,water,fire,wood,light,dark};

  function initScenes(hero,preview,dialog) {
    const canvases=[hero,preview];
    const contexts=canvases.map(c=>c.getContext('2d'));
    const visible=new Set();
    const reduced=matchMedia('(prefers-reduced-motion: reduce)');
    let palette='', moving=true, frame=0, last=0, elapsed=0;
    function active(i) {
      return visible.has(canvases[i]) && (i===1 ? dialog.open : !dialog.open);
    }
    function draw(i) {
      const canvas=canvases[i],ctx=contexts[i];
      if(!ctx || !canvas.clientWidth || !canvas.clientHeight) return;
      const dpr=Math.min(devicePixelRatio || 1,1.5);
      const width=Math.round(canvas.clientWidth*dpr), height=Math.round(canvas.clientHeight*dpr);
      if(canvas.width!==width || canvas.height!==height) {canvas.width=width;canvas.height=height;}
      // Ajustar la escena al marco preserva círculos, siluetas y líneas en teléfono.
      const scale=Math.max(width/W,height/H);
      ctx.setTransform(scale,0,0,scale,(width-W*scale)*.72,(height-H*scale)*.48);
      scenes[palette](ctx,elapsed);
    }
    function tick(time) {
      frame=0;
      if(!last || time-last>=40){
        if(last) elapsed+=Math.min(time-last,100)/1000;
        last=time;
        for(let i=0;i<canvases.length;i++) if(active(i)) draw(i);
      }
      frame=requestAnimationFrame(tick);
    }
    function refresh(){
      cancelAnimationFrame(frame);frame=0;last=0;
      if(!scenes[palette] || document.hidden) return;
      if(!canvases.some((c,i)=>contexts[i] && active(i))) return;
      for(let i=0;i<canvases.length;i++) if(active(i)) draw(i);
      if(moving && !reduced.matches) frame=requestAnimationFrame(tick);
    }
    const observer=new IntersectionObserver(entries=>{
      for(const entry of entries) {
        if(entry.isIntersecting)visible.add(entry.target);else visible.delete(entry.target);
      }
      refresh();
    });
    const resize=new ResizeObserver(refresh);
    for(const canvas of canvases) {observer.observe(canvas);resize.observe(canvas);}
    clanBadge?.addEventListener('load',refresh,{once:true});
    document.addEventListener('visibilitychange',refresh);
    reduced.addEventListener('change',refresh);
    return (next,animate)=>{
      if(next!==palette)elapsed=0;
      palette=next;moving=animate;refresh();
    };
  }

  // Validar la cuenta dentro de la transacción evita recrearla al guardar desde otra pestaña.
  async function saveTheme(user, value, onlyIfMissing=false) {
    const target=ref(db,'usuarios/'+user);
    await get(target);
    const result=await runTransaction(target, current=>{
      if (!current?.pin_hash || (onlyIfMissing && current.tema)) return;
      return {...current,tema:value};
    },{applyLocally:false});
    if (!result.committed && !onlyIfMissing) throw Error();
  }

  const legacyPalettes = new Map([
    ['marea','water'], ['tierra','wood'], ['carmesi','fire'], ['amatista','dark'], ['ambar','light']
  ]);
  const dialog = document.getElementById('themePicker');
  const form = dialog.querySelector('form');
  const save = document.getElementById('themeSave');
  const message = document.getElementById('themeMessage');
  const pickerButton = document.querySelector('.theme-btn');
  const paletteIcons = new Map(Array.from(form.querySelectorAll('[data-swatch]'), option =>
    [option.dataset.swatch, option.querySelector('img').src]));
  const emblem = pickerButton.querySelector('.theme-emblem');
  fillMargins();
  const showScene = initScenes(document.querySelector('.hero-landscape'),document.getElementById('scenePreview'),dialog);
  const motionButton = document.getElementById('sceneMotion');
  const sceneName = dialog.querySelector('.scene-name span');
  const sceneIcon = dialog.querySelector('.scene-name img');
  let moving = preferences.getItem('woofia_scene_paused') !== '1';
  function updateScene() {
    const id = document.body.dataset.palette;
    const label = moving ? tr("Pausar ambiente") : tr("Reproducir ambiente");
    motionButton.setAttribute('aria-label',label);
    motionButton.title = label;
    motionButton.textContent = moving ? 'Ⅱ' : '▶';
    document.body.toggleAttribute('data-ambient-still',!moving || document.hidden || dialog.open);
    showScene(id,moving);
  }
  document.addEventListener('visibilitychange',updateScene);
  motionButton.addEventListener('click', () => {
    moving = !moving;
    preferences.setItem('woofia_scene_paused', moving ? '0' : '1');
    updateScene();
  });
  let account = null;
  let unsubscribe;
  let connected = false;
  let readable = false;
  let readError = false;
  let pending = false;
  let saved;
  let ambientMode = 'dark';

  function normalize(value) {
    const id = legacyPalettes.get(value?.paleta) || value?.paleta;
    return {
      paleta: paletteIcons.has(id) ? id : 'axn',
      modo: value?.modo === 'light' ? 'light' : 'dark'
    };
  }
  function cacheKey(user) { return user ? 'woofia_theme_user:' + user : 'woofia_theme_guest'; }
  function cached(user) {
    try { return JSON.parse(preferences.getItem(cacheKey(user))); } catch { return null; }
  }
  function legacy() { return {paleta: 'axn', modo: preferences.getItem('axcend_theme') || ambientMode}; }
  function paint(theme) {
    document.body.dataset.palette = theme.paleta;
    emblem.hidden = theme.paleta === 'axn';
    pickerButton.querySelector('i').hidden = !emblem.hidden;
    sceneIcon.src = paletteIcons.get(theme.paleta);
    sceneName.textContent = form.querySelector('[data-swatch="'+theme.paleta+'"] strong').textContent;
    if (!emblem.hidden) emblem.src = sceneIcon.src;
    updateScene();
    document.body.classList.toggle('light', theme.modo === 'light');
    document.querySelector('meta[name="theme-color"]').content = getComputedStyle(document.body).getPropertyValue('--bg').trim();
  }
  function confirmed(theme) {
    saved = normalize(theme);
    if (!dialog.open) paint(saved);
  }
  function offline() { return !connected || navigator.onLine === false; }
  function syncHint() {
    if (!dialog.open || pending) return;
    message.textContent = !account ? tr("Se guarda en este navegador.") :
      offline() ? tr("Sin conexión para guardar en tu perfil.") :
      readError ? tr("No se pudo leer el tema de tu perfil.") :
      !readable ? tr("Consultando tu perfil…") : tr("Se guarda en tu perfil del clan.");
    save.disabled = Boolean(account && (offline() || !readable));
  }

  window.addEventListener('offline', syncHint);
  window.addEventListener('online', syncHint);
  onValue(ref(db,'.info/connected'), snap => { connected = snap.val() === true; syncHint(); });

  function clearAccountTheme(user) {
    preferences.removeItem(cacheKey(user));
  }

  function setThemeAccount(user) {
    if (user === account) return;
    unsubscribe?.();
    if (dialog.open) dialog.close();
    account = user;
    readError = false;
    readable = false;
    pending = false;
    const local = cached(user);
    confirmed(local || cached(null) || legacy());
    if (!user) return;
    const target = ref(db, 'usuarios/' + user + '/tema');
    let adopted = false;
    unsubscribe = onValue(target, snap => {
      if (account !== user) return;
      readError = false;
      readable = true;
      const remote = snap.val();
      const guest = cached(null);
      if (remote) {
        confirmed(remote);
        preferences.setItem(cacheKey(user), JSON.stringify(saved));
      } else {
        confirmed(guest || legacy());
        preferences.removeItem(cacheKey(user));
        if (guest && !adopted) {
          adopted = true;
          saveTheme(user,normalize(guest),true).catch(() => { /* El usuario puede volver a guardar desde el selector. */ });
        }
      }
      syncHint();
    }, () => {
      if (account !== user) return;
      readError = true;
      readable = false;
      syncHint();
    });
  }
  function selected() {
    return normalize({paleta:form.elements.palette.value, modo:form.elements.appearance.value});
  }
  confirmed(cached(null) || legacy());
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', event => {
    ambientMode = event.matches ? 'dark' : 'light';
    if (!cached(account) && !cached(null) && !preferences.getItem('axcend_theme')) confirmed(legacy());
  });
  pickerButton.addEventListener('click', () => {
    form.elements.appearance.value = saved.modo;
    form.elements.palette.value = saved.paleta;
    dialog.showModal();
    updateScene();
    syncHint();
  });
  form.addEventListener('change', () => { paint(selected()); syncHint(); });
  document.getElementById('themeClose').addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => { paint(saved); });
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (pending || save.disabled) return;
    const value = selected();
    const user = account;
    if (user) {
      pending = true;
      save.disabled = true;
      message.textContent = tr("Guardando en tu perfil…");
      try {
        await saveTheme(user,value);
      } catch {
        if (user === account) message.textContent = tr("No se pudo guardar. Volvé a intentarlo.");
        return;
      } finally {
        if (user === account) { pending = false; save.disabled = offline() || !readable; }
      }
      if (user !== account) return;
    }
    preferences.setItem(cacheKey(user), JSON.stringify(value));
    confirmed(value);
    dialog.close();
  });

  const art = document.querySelector('.hero-art');
  const frames = [...art.querySelectorAll('img')];
  const mobile = matchMedia('(max-width:680px)');
  const reduced = reducedMotion;
  const controls = document.querySelector('.cover-controls');
  const pause = document.getElementById('coverPause');
  const catalog = [
    ...Array.from(document.querySelectorAll('#grid .card img'), img => [img.alt, img.src]),
    ...JSON.parse(document.getElementById('coverExtras').textContent)
  ];
  let lastNames = (session.getItem('woofia_cover') || '').split('|');
  let bag = [];
  let paused = reduced.matches;
  let timer;

  function draw(excluded) {
    if (!bag.length) {
      bag = catalog.slice();
      for (let i = bag.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [bag[i], bag[j]] = [bag[j], bag[i]];
      }
    }
    const index = bag.findIndex(([name]) => !excluded.includes(name));
    return bag.splice(Math.max(0, index), 1)[0];
  }
  let firstCover = true;
  function replaceFrame(frame, src) {
    const slice = frame.parentElement;
    const previous = slice.querySelector('.cover-previous');
    const veil = previous || frame.cloneNode(false);
    previous?.getAnimations().forEach(animation => animation.cancel());
    if (firstCover || reduced.matches || document.hidden) {
      previous?.remove();
      frame.src = src;
      return;
    }
    // El retrato anterior cubre el nuevo hasta que el navegador pueda dibujarlo.
    if (!previous) {
      veil.className = 'cover-previous';
      veil.alt = '';
      veil.setAttribute('aria-hidden','true');
      slice.append(veil);
    } else if (frame.complete && frame.naturalWidth) veil.src = frame.src;
    frame.src = src;
    const expected = frame.src;
    const finish = () => {
      if (frame.src !== expected || !veil.isConnected) return;
      const fade = animate(veil,[{opacity:1},{opacity:0}],520);
      if (!fade) { veil.remove(); return; }
      fade.finished.then(() => veil.remove(), () => {
        if (reduced.matches) veil.remove();
      });
    };
    frame.decode().then(finish, () => { if (frame.src === expected) veil.remove(); });
  }
  function changeCover() {
    const names = [];
    for (const frame of frames.slice(0, mobile.matches ? 1 : 3)) {
      const [name, src] = draw([...lastNames, ...names]);
      replaceFrame(frame,src);
      names.push(name);
    }
    firstCover = false;
    art.setAttribute('aria-label', names.map(championName).join(' · '));
    lastNames = names;
    session.setItem('woofia_cover', names.join('|'));
  }
  function schedule() {
    clearInterval(timer);
    if (!paused && !document.hidden) timer = setInterval(changeCover, 9000);
    pause.setAttribute('aria-label', paused ? tr("Reproducir portada") : tr("Pausar portada"));
    pause.title = pause.getAttribute('aria-label');
    pause.firstElementChild.textContent = paused ? '▶' : 'Ⅱ';
  }
  pause.addEventListener('click', () => { paused = !paused; schedule(); });
  document.getElementById('coverNext').addEventListener('click', () => { changeCover(); schedule(); });
  document.addEventListener('visibilitychange', schedule);
  mobile.addEventListener('change', changeCover);
  reduced.addEventListener('change', () => { paused = reduced.matches; schedule(); });
  art.removeAttribute('aria-hidden');
  art.setAttribute('role', 'img');
  changeCover();
  controls.hidden = false;
  schedule();

  const display = document.getElementById('countdown');
  const label = document.getElementById('clockLabel');
  const units = [tr("Días"), tr("Horas"), tr("Min"), tr("Seg")];
  let digits = [];

  function showStatus(heading, text, state) {
    if (label.textContent !== heading) label.textContent = heading;
    if (display.textContent !== text) display.textContent = text;
    if (digits.length) digits = [];
    if (display.parentElement.dataset.state !== state) display.parentElement.dataset.state = state;
    const title = text + ' · WOOFIA XXL';
    if (document.title !== title) document.title = title;
  }

  function renderClock({ganadorRescate, ganadorFinal, ganadorMetodo, resetToken, roundUnavailable, finVotacion, now}) {
    if (ganadorRescate || ganadorFinal) {
      const heading = ganadorRescate ? tr("Ganador por rescate") : ganadorMetodo === 'rng' ? tr("Ganador por desempate") : tr("Ganador de la ronda");
      return showStatus(heading, championName(ganadorRescate || ganadorFinal), 'closed');
    }
    if (!resetToken) return showStatus(tr("Estado de la ronda"), roundUnavailable ? tr("Ronda sin sincronizar") : tr("Conectando con la ronda…"), 'pending');
    if (!finVotacion) return showStatus(tr("Estado de la ronda"), tr("Ronda abierta · Sin fecha límite"), 'open');
    const seconds = Math.ceil((finVotacion - now) / 1000);
    if (seconds <= 0) return showStatus(tr("Fin de la ronda"), tr("Votación cerrada"), 'closed');

    if (!digits.length) {
      label.textContent = tr("Cierre de votación");
      display.parentElement.dataset.state = 'ticking';
      display.replaceChildren();
      digits = units.map(unit => {
        const cell = document.createElement('span');
        cell.className = 'clock-unit';
        const value = document.createElement('strong');
        const name = document.createElement('small');
        name.textContent = unit;
        cell.append(value, ' ', name);
        display.append(cell, ' ');
        return value;
      });
    }
    const values = [Math.floor(seconds / 86400), Math.floor(seconds / 3600) % 24, Math.floor(seconds / 60) % 60, seconds % 60]
      .map(value => String(value).padStart(2, '0'));
    digits.forEach((digit, i) => { if (digit.textContent !== values[i]) digit.textContent = values[i]; });
    document.title = values[0] + 'd ' + values.slice(1).join(':') + ' · WOOFIA XXL';
  }

  watchTime(db);

    const VOTE_KEY = "axcend_vote";
    const VOTER_ID_KEY = "axcend_voter_id";
    const RESCUE_KEY = "axcend_rescate";
    const USER_KEY = "axcend_username";
    const USER_ORIG_KEY = "axcend_username_original";
    const SESSION_AUTH_KEY = "axcend_session_user";





    let finVotacion = 0;
    let resetToken = "";
    let votosActuales = {};
    let totalMiembros = 41;
    let cooldowns = {};
    let rescates = {};
    let ganadorRescate = "";
    let ganadorFinal = "";
    let ganadorMetodo = "";
    let rngTriggerAt = 0;
    let rngResultado = null;
    let rngAnimacionEnCurso = false;
    let rngAnimacionMostradaKey = "";
    let votoPendiente = "";
    let rescatePendiente = "";
    let accionModal = "votar";
    let usernameActual = "";
    let usernameOriginalActual = "";
    let unsubscribeAccount = null;
    let unsubscribeVotanteActual = null;
    let unsubscribeRescatadorActual = null;
    let appInicializada = false;
    let historialActual = {};
    let chartCerradoPorUsuario = false;
    let ultimoGanadorMostrado = "";

    let prediccionesActuales = {};
    let statsUsuarios = {};
    let statsLoaded = false;
    let rolesActuales = { lider: "", sublider: "" };
    let prediccionesResueltasToken = "";
    let personajeSeleccionadoPred = null;

    let mantenimientoActivo = false;
    let mantenimientoMsg = "";
    let devBypassMantenimiento = false;
    let shortcutBuffer = "";

    let prevBadgeStats = null;
    let loginTemp = { original: "", normalized: "", mode: null };
    let cambiarPinTieneActual = false;

    function restringirSoloNumeros(input) {
      if (!input) return;

      input.addEventListener('keydown', (e) => {
        // Permitir teclas de navegación y control
        if (['Backspace', 'Tab', 'Enter', 'Delete', 'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End'].includes(e.key)) {
          return;
        }
        // Permitir atajos con Ctrl o Meta (Cmd en Mac): copiar, pegar, seleccionar todo
        if (e.ctrlKey || e.metaKey) {
          return;
        }
        // Bloquear cualquier tecla que no sea un número del 0 al 9
        if (!/^[0-9]$/.test(e.key)) {
          e.preventDefault();
        }
      });

      // Sanitizar en input ante autocompletado o teclados virtuales
      input.addEventListener('input', () => {
        const limpio = input.value.replace(/\D/g, '');
        if (input.value !== limpio) {
          input.value = limpio;
        }
      });

      // Sanitizar al pegar texto
      input.addEventListener('paste', (e) => {
        const textoPegado = (e.clipboardData || window.clipboardData).getData('text');
        if (!/^\d+$/.test(textoPegado)) {
          e.preventDefault();
          const soloDigitos = textoPegado.replace(/\D/g, '').slice(0, input.maxLength || 8);
          const inicio = input.selectionStart || 0;
          const fin = input.selectionEnd || 0;
          const actual = input.value;
          input.value = (actual.slice(0, inicio) + soloDigitos + actual.slice(fin)).slice(0, input.maxLength || 8);
          input.dispatchEvent(new Event('input'));
        }
      });
    }

    function setupNumericInputs() {
      document.querySelectorAll('.pin-input-wrap input').forEach(restringirSoloNumeros);
    }

    // BOTONES PARA VER/OCULTAR PIN (OJITO)
    function setupAllPinToggles() {
      document.querySelectorAll('.pin-toggle-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          const targetId = btn.dataset.target;
          const input = document.getElementById(targetId);
          if (!input) return;
          const isPassword = input.type === 'password';
          input.type = isPassword ? 'text' : 'password';
          const openIcon = btn.querySelector('.eye-open');
          const closedIcon = btn.querySelector('.eye-closed');
          if (openIcon && closedIcon) {
            openIcon.style.display = isPassword ? 'none' : 'block';
            closedIcon.style.display = isPassword ? 'block' : 'none';
          }
          input.focus();
        });
      });
    }

    function resetPinToggles() {
      document.querySelectorAll('.pin-toggle-btn').forEach(btn => {
        const targetId = btn.dataset.target;
        const input = document.getElementById(targetId);
        if (input) input.type = 'password';
        const openIcon = btn.querySelector('.eye-open');
        const closedIcon = btn.querySelector('.eye-closed');
        if (openIcon) openIcon.style.display = 'block';
        if (closedIcon) closedIcon.style.display = 'none';
      });
    }

    // CONTROL DE SESIÓN AUTENTICADA CON PIN
    function estaAutenticado() {
      if (!usernameActual) return false;
      return session.getItem(SESSION_AUTH_KEY) === usernameActual;
    }

    async function agregarLog(tipo, subtipo, mensaje, detalles = {}) {
      try { await push(ref(db, 'logs'), { tipo, subtipo, fecha: Date.now(), mensaje, detalles }); }
      catch (e) { console.warn('log fail', e); }
    }

    function mostrarToast(mensaje, tipo = "success", medal = "") {
      const container = document.getElementById("toastContainer");
      const toast = document.createElement("div");
      toast.className = "toast " + tipo;
      const icon = tipo === "error" ? "⚠️" : tipo === "rescue" ? "🔥" : tipo === "dice" ? "🎲" : tipo === "oracle" ? "🔮" : tipo === "badge" ? "🏅" : "✅";
      if (medal) toast.dataset.medal=medal;
      toast.textContent = medal ? mensaje : icon+" "+mensaje;
      container.appendChild(toast);
      setTimeout(() => { toast.remove(); }, 4200);
    }

    function levenshtein(a, b) {
      const m = a.length, n = b.length;
      if (m === 0) return n; if (n === 0) return m;
      const dp = Array(m + 1).fill(null).map(() => Array(n + 1).fill(0));
      for (let i = 0; i <= m; i++) dp[i][0] = i;
      for (let j = 0; j <= n; j++) dp[0][j] = j;
      for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++) {
        dp[i][j] = a[i-1] === b[j-1] ? dp[i-1][j-1] : 1 + Math.min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1]);
      }
      return dp[m][n];
    }
    function coincideBusqueda(nombreNorm, q) {
      if (!q) return true;
      if (nombreNorm.includes(q) || matchesChampion(nombreNorm, q)) return true;
      if (q.length < 3) return false;
      const palabras = nombreNorm.split(/[\s_]+/).filter(Boolean);
      const threshold = q.length <= 4 ? 1 : q.length <= 6 ? 2 : 3;
      if (palabras.some(p => levenshtein(p, q) <= threshold)) return true;
      if (levenshtein(nombreNorm, q) <= Math.min(threshold, 2)) return true;
      return false;
    }

    const normalizarNombre = normalized;

    function getUsername() { return preferences.getItem(USER_KEY) || ""; }
    function getUsernameOriginal() { return preferences.getItem(USER_ORIG_KEY) || ""; }
    function setUsername(original, normalized) {
      preferences.setItem(USER_KEY, normalized);
      preferences.setItem(USER_ORIG_KEY, original);
      usernameActual = normalized; usernameOriginalActual = original;
    }


    async function obtenerUsuario(normalized) {
      const snap = await get(ref(db, 'usuarios/' + normalized));
      return snap.exists() ? snap.val() : null;
    }

    async function existeLegacy(normalized) {
      const snapV = await get(ref(db, 'votantes/' + normalized));
      if (snapV.exists()) return true;
      const snapR = await get(ref(db, 'rescatadores/' + normalized));
      return snapR.exists();
    }

    async function crearUsuario(user, original, pin) {
      const hash = await pinDigest(pin);
      const tx = await runTransaction(ref(db,'usuarios/'+user), current => {
        if (current?.pin_hash) return;
        return {...current,nombreOriginal:current?.nombreOriginal || original,pin_hash:hash,creado:current?.creado || now()};
      },{applyLocally:false});
      if (!tx.committed) throw Error(tr("Este usuario ya tiene PIN. Volvé e ingresá con tu clave."));
    }

    async function verificarPin(normalized, pin) {
      const user = await obtenerUsuario(normalized);
      if (!user || !user.pin_hash) return false;
      const hash = await pinDigest(pin);
      return hash === user.pin_hash;
    }

    async function actualizarPin(user, nuevo, original, actual) {
      const previous = actual ? await pinDigest(actual) : null;
      const hash = await pinDigest(nuevo);
      await get(ref(db,'usuarios/'+user));
      const tx = await runTransaction(ref(db,'usuarios/'+user), current => {
        if (!current) return;
        if ((current?.pin_hash || null) !== previous) return;
        return {...current,nombreOriginal:current?.nombreOriginal || original,pin_hash:hash};
      },{applyLocally:false});
      if (!tx.committed) throw Error(tr("El PIN actual cambió. Volvé a ingresar."));
    }

    function mostrarLoginModal() {
      const overlay = document.getElementById("loginOverlay");
      overlay.classList.remove("hidden");
      resetLoginModal();
      overlay.querySelector(".login-modal").scrollTop = 0;
      document.getElementById("inputUsername").focus({preventScroll:true});
    }
    document.getElementById('btnAbrirLogin').addEventListener('click', mostrarLoginModal);

    function cerrarLoginModal() { document.getElementById("loginOverlay").classList.add("hidden"); }

    function actualizarBotonLogin() {
      const btn = document.getElementById('btnAbrirLogin');
      if (!btn) return;
      document.getElementById('profileLink').hidden = !estaAutenticado();
      btn.style.display = estaAutenticado() ? 'none' : 'inline-flex';
    }

    function resetLoginModal() {
      document.getElementById("loginStep1").style.display = "block";
      document.getElementById("loginStep2Login").style.display = "none";
      document.getElementById("loginStep2Create").style.display = "none";
      document.getElementById("inputUsername").value = getUsernameOriginal() || "";
      document.getElementById("inputPin").value = "";
      document.getElementById("inputPinNew").value = "";
      document.getElementById("inputPinConfirm").value = "";
      document.getElementById("loginMsg1").textContent = "";
      document.getElementById("loginMsg1").className = "lm-msg";
      document.getElementById("loginMsg2").textContent = "";
      document.getElementById("loginMsg2").className = "lm-msg";
      document.getElementById("loginMsg3").textContent = "";
      document.getElementById("loginMsg3").className = "lm-msg";
      resetPinToggles();
      loginTemp = { original: "", normalized: "", mode: null };
    }

    async function continuarLogin() {
      const original = document.getElementById("inputUsername").value.trim();
      const msg = document.getElementById("loginMsg1");
      if (original.length < 2) { msg.textContent = tr("El nombre debe tener al menos 2 caracteres."); msg.className = "lm-msg"; return; }
      const normalized = normalizarNombre(original);
      if (normalized.length < 2) { msg.textContent = tr("El nombre contiene caracteres no válidos."); msg.className = "lm-msg"; return; }
      if (roundUnavailable) { msg.textContent = tr("Necesitás conexión con la ronda para ingresar."); msg.className = "lm-msg"; return; }
      msg.textContent = tr("Verificando..."); msg.className = "lm-msg loading";

      try {
        const user = await obtenerUsuario(normalized);
        if (user && user.pin_hash) {
          loginTemp = { original:user.nombreOriginal || original, normalized, mode:"login" };
          document.getElementById("loginStep1").style.display = "none";
          document.getElementById("loginStep2Login").style.display = "block";
          document.getElementById("pinLoginName").textContent = original;
          document.getElementById("inputPin").value = "";
          document.getElementById("loginMsg2").textContent = "";
          document.getElementById("loginMsg2").className = "lm-msg";
          resetPinToggles();
          setTimeout(() => document.getElementById("inputPin").focus(), 100);
        } else {
          const legacy = await existeLegacy(normalized);
          loginTemp = { original, normalized, mode: legacy ? "migrate" : "new" };
          document.getElementById("loginStep1").style.display = "none";
          document.getElementById("loginStep2Create").style.display = "block";
          const desc = document.getElementById("createDesc");
          if (legacy) {
            desc.innerHTML = safeHTML(`${tr("Bienvenido de vuelta, <strong>")}${escapeHTML(original)}${tr("</strong>. Por seguridad, ahora necesitás <strong>crear un PIN</strong> (4-8 dígitos) para proteger tu cuenta.")}`);
          } else {
            desc.innerHTML = safeHTML(`${tr("¡Hola, <strong>")}${escapeHTML(original)}${tr("</strong>! Elegí un <strong>PIN de 4-8 dígitos</strong> para proteger tu cuenta y votar.")}`);
          }
          document.getElementById("inputPinNew").value = "";
          document.getElementById("inputPinConfirm").value = "";
          document.getElementById("loginMsg3").textContent = "";
          document.getElementById("loginMsg3").className = "lm-msg";
          resetPinToggles();
          setTimeout(() => document.getElementById("inputPinNew").focus(), 100);
        }
        msg.textContent = ""; msg.className = "lm-msg";
      } catch (e) {
        msg.textContent = tr("Error: ") + e.message; msg.className = "lm-msg";
      }
    }

    async function procesarPinLogin() {
      const pin = document.getElementById("inputPin").value;
      const msg = document.getElementById("loginMsg2");
      if (!/^\d{4,8}$/.test(pin)) { msg.textContent = tr("El PIN debe tener entre 4 y 8 dígitos numéricos."); msg.className = "lm-msg"; return; }
      msg.textContent = tr("Verificando..."); msg.className = "lm-msg loading";
      try {
        const ok = await verificarPin(loginTemp.normalized, pin);
        if (!ok) {
          msg.textContent = tr("PIN incorrecto."); msg.className = "lm-msg";
          document.getElementById("inputPin").value = "";
          return;
        }
        await finalizarLogin(loginTemp.original, loginTemp.normalized);
      } catch (e) {
        msg.textContent = tr("Error: ") + e.message; msg.className = "lm-msg";
      }
    }

    async function procesarPinCreate() {
      const pin = document.getElementById("inputPinNew").value;
      const pin2 = document.getElementById("inputPinConfirm").value;
      const msg = document.getElementById("loginMsg3");
      if (!/^\d{4,8}$/.test(pin)) { msg.textContent = tr("El PIN debe tener entre 4 y 8 dígitos numéricos."); msg.className = "lm-msg"; return; }
      if (pin !== pin2) { msg.textContent = tr("Los PINs no coinciden."); msg.className = "lm-msg"; return; }
      msg.textContent = tr("Creando..."); msg.className = "lm-msg loading";
      try {
        await crearUsuario(loginTemp.normalized, loginTemp.original, pin);
        await finalizarLogin(loginTemp.original, loginTemp.normalized);
      } catch (e) {
        msg.textContent = tr("Error: ") + e.message; msg.className = "lm-msg";
      }
    }

    async function finalizarLogin(original, normalized) {
      setUsername(original, normalized);
      session.setItem(SESSION_AUTH_KEY, normalized);
      session.setItem(USER_ORIG_KEY,original);
      resetLoginModal();
      cerrarLoginModal();
      actualizarHeaderUsuario();
      iniciarListenerUsuario();
      actualizarPrediccionRow();
      refrescarBotones(); renderCdPanel(); renderBadges();

      let yaVoto = false;
      try {
        const snapV = await get(ref(db, 'votantes/' + normalized));
        const snapR = await get(ref(db, 'rescatadores/' + normalized));
        yaVoto = snapV.exists() || snapR.exists();
      } catch (e) {}

      if (yaVoto) {
        mostrarToast(`${tr("Bienvenido, ")}${original}${tr(". Ya votaste — podés ver la votación pero no votar de nuevo.")}`, "success");
      } else {
        mostrarToast(`${tr("¡Bienvenido, ")}${original}!`, "success");
      }
      agregarLog('admin', 'login', `👤 Ingresó: ${original}`, { username: normalized, usernameOriginal: original, yaVoto });
    }

    document.getElementById("btnContinuar").addEventListener("click", continuarLogin);
    document.getElementById("inputUsername").addEventListener("keydown", (e) => { if (e.key === "Enter") continuarLogin(); });
    document.getElementById("btnEntrarPin").addEventListener("click", procesarPinLogin);
    document.getElementById("inputPin").addEventListener("keydown", (e) => { if (e.key === "Enter") procesarPinLogin(); });
    document.getElementById("btnCrearPin").addEventListener("click", procesarPinCreate);
    document.getElementById("inputPinNew").addEventListener("keydown", (e) => { if (e.key === "Enter") document.getElementById("inputPinConfirm").focus(); });
    document.getElementById("inputPinConfirm").addEventListener("keydown", (e) => { if (e.key === "Enter") procesarPinCreate(); });

    document.getElementById("btnVolver1").addEventListener("click", () => {
      document.getElementById("loginStep2Login").style.display = "none";
      document.getElementById("loginStep1").style.display = "block";
      loginTemp = { original: "", normalized: "", mode: null };
      setTimeout(() => document.getElementById("inputUsername").focus(), 100);
    });
    document.getElementById("btnVolver2").addEventListener("click", () => {
      document.getElementById("loginStep2Create").style.display = "none";
      document.getElementById("loginStep1").style.display = "block";
      loginTemp = { original: "", normalized: "", mode: null };
      setTimeout(() => document.getElementById("inputUsername").focus(), 100);
    });
    document.getElementById("btnCerrarLogin").addEventListener("click", () => { resetLoginModal(); cerrarLoginModal(); });
    document.getElementById("loginOverlay").addEventListener("click", (e) => {
      if (e.target.id === "loginOverlay") { resetLoginModal(); cerrarLoginModal(); }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (!document.getElementById("loginOverlay").classList.contains("hidden")) { resetLoginModal(); cerrarLoginModal(); }
        const mc = document.getElementById("modalCambiarUsuario");
        if (mc && mc.classList.contains("active")) cerrarModalCambiarUsuario();
        const mp = document.getElementById("modalCambiarPin");
        if (mp && mp.classList.contains("active")) cerrarModalCambiarPin();
      }
    });

    window.cerrarModalCambiarUsuario = function() {
      document.getElementById("modalCambiarUsuario").classList.remove("active");
    };
    window.confirmarCambiarUsuario = function() {
      cerrarModalCambiarUsuario();
      detenerListenersUsuario();
      releaseActivity();
      session.removeItem(SESSION_AUTH_KEY);
      session.removeItem(USER_ORIG_KEY);
      setThemeAccount(null);
      setShadowAccount(null);
      preferences.removeItem(USER_KEY); preferences.removeItem(USER_ORIG_KEY);
      session.removeItem(VOTE_KEY+":"+usernameActual); session.removeItem(RESCUE_KEY+":"+usernameActual);
      usernameActual = ""; usernameOriginalActual = "";
      votoPendiente = ""; rescatePendiente = "";
      prevBadgeStats = null;
      actualizarHeaderUsuario(); refrescarBotones(); renderCdPanel(); renderBadges();
      actualizarPrediccionRow();
      mostrarToast(tr("Sesión cerrada. Ingresa el nuevo usuario."), "success");
      mostrarLoginModal();
    };

    document.getElementById("btnCambiarNombre").addEventListener("click", () => {
      const nombre = usernameOriginalActual || tr("usuario actual");
      document.getElementById("modalCambiarText").textContent = `${tr("Actualmente estás como \"")}${nombre}${tr("\". Al cambiar, podrás ingresar con otro nombre. Tu voto y predicción (si ya hiciste) quedan registrados en el sistema. ¿Continuar?")}`;
      document.getElementById("modalCambiarUsuario").classList.add("active");
    });

    document.getElementById('btnCambiarUsuario2')?.addEventListener('click', () => {
      document.getElementById('btnCambiarNombre').click();
    });

    window.cerrarModalCambiarPin = function() {
      document.getElementById("modalCambiarPin").classList.remove("active");
      document.getElementById("inputPinActual").value = "";
      document.getElementById("inputPinNuevo").value = "";
      document.getElementById("inputPinNuevoConfirm").value = "";
      document.getElementById("msgCambiarPin").textContent = "";
      resetPinToggles();
    };

    document.getElementById("btnCambiarPin").addEventListener("click", async () => {
      if (!usernameActual) return;
      try {
        const user = await obtenerUsuario(usernameActual);
        cambiarPinTieneActual = !!(user && user.pin_hash);
      } catch (e) {
        mostrarToast(tr("No se pudo consultar el PIN."), "error"); return;
      }
      const titleEl = document.getElementById("modalPinTitle");
      const textEl = document.getElementById("modalPinText");
      const wrapActual = document.getElementById("wrapPinActual");
      if (cambiarPinTieneActual) {
        titleEl.textContent = tr("🔐 Cambiar PIN");
        textEl.textContent = tr("Ingresá tu PIN actual y elegí uno nuevo.");
        wrapActual.style.display = "flex";
        document.getElementById("inputPinActual").value = "";
      } else {
        titleEl.textContent = tr("🔐 Crear PIN");
        textEl.textContent = tr("Aún no tenés PIN. Elegí uno para proteger tu cuenta.");
        wrapActual.style.display = "none";
      }
      document.getElementById("inputPinNuevo").value = "";
      document.getElementById("inputPinNuevoConfirm").value = "";
      document.getElementById("msgCambiarPin").textContent = "";
      resetPinToggles();
      document.getElementById("modalCambiarPin").classList.add("active");
      setTimeout(() => (cambiarPinTieneActual ? document.getElementById("inputPinActual") : document.getElementById("inputPinNuevo")).focus(), 100);
    });

    window.confirmarCambiarPin = async function() {
      if (!usernameActual) return;
      const nuevo = document.getElementById("inputPinNuevo").value;
      const nuevo2 = document.getElementById("inputPinNuevoConfirm").value;
      const msg = document.getElementById("msgCambiarPin");

      if (cambiarPinTieneActual) {
        const actual = document.getElementById("inputPinActual").value;
        if (!/^\d{4,8}$/.test(actual)) { msg.textContent = tr("PIN actual inválido (4-8 dígitos numéricos)."); return; }
        msg.textContent = tr("Verificando...");
        const ok = await verificarPin(usernameActual, actual).catch(() => false);
        if (!ok) { msg.textContent = tr("PIN actual incorrecto."); return; }
      }
      if (!/^\d{4,8}$/.test(nuevo)) { msg.textContent = tr("El nuevo PIN debe tener entre 4 y 8 dígitos numéricos."); return; }
      if (nuevo !== nuevo2) { msg.textContent = tr("Los PINs nuevos no coinciden."); return; }

      msg.textContent = tr("Guardando...");
      try {
        await actualizarPin(usernameActual,nuevo,usernameOriginalActual,cambiarPinTieneActual ? document.getElementById("inputPinActual").value : null);
        mostrarToast(cambiarPinTieneActual ? tr("🔐 PIN actualizado.") : tr("🔐 PIN creado correctamente."), "success");
        cerrarModalCambiarPin();
        agregarLog('admin', cambiarPinTieneActual ? 'pin_cambiado' : 'pin_creado',
          `🔐 ${usernameOriginalActual} ${cambiarPinTieneActual ? 'cambió' : 'creó'} su PIN`,
          { username: usernameActual });
      } catch (e) {
        msg.textContent = tr("Error: ") + e.message;
      }
    };

    function actualizarHeaderUsuario() {
      const badge = document.getElementById("userBadge");
      if (badge) badge.style.display = "none";
      actualizarBotonLogin();
    }

    function detenerListenersUsuario() {
      if (unsubscribeAccount) { unsubscribeAccount(); unsubscribeAccount=null; }
      if (unsubscribeVotanteActual) { unsubscribeVotanteActual(); unsubscribeVotanteActual = null; }
      if (unsubscribeRescatadorActual) { unsubscribeRescatadorActual(); unsubscribeRescatadorActual = null; }
    }

    function iniciarListenerUsuario() {
      if (!usernameActual) return;
      detenerListenersUsuario();
      const userAlIniciar = usernameActual;
      unsubscribeAccount=onValue(ref(db,'usuarios/'+userAlIniciar),snapshot=>{
        if (userAlIniciar!==usernameActual || snapshot.exists()) return;
        clearAccountTheme(userAlIniciar);
        cerrarModal();
        cerrarModalPrediccion();
        cerrarModalCambiarPin();
        confirmarCambiarUsuario();
      });
      setThemeAccount(userAlIniciar);
      setShadowAccount(userAlIniciar);
      connectActivity(userAlIniciar,usernameOriginalActual || userAlIniciar,mostrarToast);
      unsubscribeVotanteActual = onValue(ref(db, 'votantes/' + usernameActual), (snap) => {
        if (userAlIniciar !== usernameActual) return;
        if (snap.exists()) {
          const val = snap.val();
          const personaje = typeof val === 'string' ? val : (val.personaje || '');
          setVote(personaje);
        } else session.removeItem(VOTE_KEY+":"+usernameActual);
        actualizarHeaderUsuario(); refrescarBotones(); renderCdPanel();
      });
      unsubscribeRescatadorActual = onValue(ref(db, 'rescatadores/' + usernameActual), (snap) => {
        if (userAlIniciar !== usernameActual) return;
        if (snap.exists()) {
          const val = snap.val();
          const personaje = typeof val === 'string' ? val : (val.personaje || '');
          setRescue(personaje);
        } else session.removeItem(RESCUE_KEY+":"+usernameActual);
        actualizarHeaderUsuario(); refrescarBotones(); renderCdPanel();
      });
    }

    function getVoterId() {
      let id = preferences.getItem(VOTER_ID_KEY);
      if (!id) { id = "v" + Date.now() + "_" + Math.random().toString(36).slice(2,10); preferences.setItem(VOTER_ID_KEY, id); }
      return id;
    }
    const params = new URLSearchParams(location.search);
    if (params.get("reset") === "1") {
      session.removeItem(VOTE_KEY+":"+usernameActual); session.removeItem(RESCUE_KEY+":"+usernameActual);
      params.delete("reset");
      const nuevaUrl = location.pathname + (params.toString() ? "?" + params.toString() : "") + location.hash;
      history.replaceState({}, "", nuevaUrl);
    }
    function getVote() { return session.getItem(VOTE_KEY+":"+usernameActual) || ""; }
    function setVote(n) { session.setItem(VOTE_KEY+":"+usernameActual, n); }
    function getRescue() { return session.getItem(RESCUE_KEY+":"+usernameActual) || ""; }
    function setRescue(n) { session.setItem(RESCUE_KEY+":"+usernameActual, n); }

    window.filtrar = function() {
      const q = document.getElementById("filtro").value.toLowerCase().trim();
      let visibles = 0;
      document.querySelectorAll("#grid .card").forEach(function(c) {
        if (c.dataset.ocultaPorCd === "1") { c.style.display = "none"; return; }
        const coincide = coincideBusqueda(c.dataset.name, q);
        c.style.display = coincide ? "" : "none";
        if (coincide) visibles++;
      });
      document.getElementById("emptySearch").hidden = visibles !== 0;
      document.getElementById("contador").textContent = quantity(visibles,local('personaje','character',''),local('personajes','characters',''),'位角色');
    };

    let lightboxImages = [];
    let lightboxIndex = 0;
    function recolectarImagenesLightbox() {
      return Array.from(document.querySelectorAll('#grid .card img, #cdList .cd-card img'))
        .filter(img => img.offsetParent !== null);
    }
    function bindLightbox(img) {
      img.tabIndex = 0;
      img.setAttribute("role","button");
      img.setAttribute("aria-label",tr("Ampliar ")+img.alt);
      img.onkeydown = e => { if (["Enter"," "].includes(e.key)) { e.preventDefault(); img.click(); } };
      img.addEventListener("click", function() {
        lightboxImages = recolectarImagenesLightbox();
        lightboxIndex = lightboxImages.indexOf(this);
        if (lightboxIndex < 0) lightboxIndex = 0;
        abrirLightbox();
      });
    }
    let galleryEffect;
    function abrirLightbox(dir = 0) {
      if (lightboxImages.length === 0) return;
      const img = lightboxImages[lightboxIndex];
      if (!img) return;
      document.getElementById("lb-img").alt = img.alt;
      const portrait = document.getElementById("lb-img");
      portrait.src = img.src;
      galleryEffect?.cancel();
      galleryEffect = animate(portrait,[{opacity:.6,transform:'translateX(' + dir*8 + 'px)'},{opacity:1,transform:'none'}],220);
      document.getElementById("lb-name").textContent = img.alt;
      document.getElementById("lb-counter").textContent = `${lightboxIndex + 1} / ${lightboxImages.length}`;
      document.getElementById("lightbox").classList.add("active");
    }
    window.navegarLightbox = function(dir) {
      if (lightboxImages.length === 0) return;
      lightboxIndex = (lightboxIndex + dir + lightboxImages.length) % lightboxImages.length;
      abrirLightbox(dir);
    };
    document.querySelectorAll("#grid .card").forEach(card => {
      const label = card.querySelector('.name');
      const image = card.querySelector('img');
      paintChampionName(label, label.textContent);
      image.alt = championName(image.alt);
      bindLightbox(image);
    });
    window.cerrarLightbox = function() { document.getElementById("lightbox").classList.remove("active"); };
    document.addEventListener("keydown", function(e) {
      const lb = document.getElementById("lightbox");
      if (!lb.classList.contains("active")) return;
      if (e.key === "Escape") cerrarLightbox();
      else if (e.key === "ArrowLeft") { e.preventDefault(); navegarLightbox(-1); }
      else if (e.key === "ArrowRight") { e.preventDefault(); navegarLightbox(1); }
    });
    document.getElementById("lightbox").addEventListener("click", function(e) {
      if (e.target.id === "lb-img") return;
      cerrarLightbox();
    });

    function votacionCerrada() { return finVotacion > 0 && now() >= finVotacion; }
    function votacionFinalizada() { return votacionCerrada() || ganadorRescate !== "" || ganadorFinal !== ""; }
    function estaEnCd(nombre) { const cd = cooldowns[nombre]; return !!(cd && cd.activo && cd.hasta > now()); }

    function calcularRankingLocal() {
      return Object.entries(votosActuales).filter(([n]) => roster.includes(n) && !estaEnCd(n))
        .map(([n, v]) => ({ nombre: n, votos: v || 0 }))
        .filter(x => x.votos > 0).sort((a, b) => b.votos - a.votos);
    }
    function obtenerEmpateLocal() {
      const r = calcularRankingLocal();
      if (r.length < 2) return null;
      const max = r[0].votos;
      const emp = r.filter(x => x.votos === max);
      if (emp.length < 2) return null;
      return { empatados: emp, maxVotos: max };
    }

    function aplicarVisibilidadGrid() {
      const q = (document.getElementById("filtro").value || "").toLowerCase().trim();
      let visibles = 0;
      document.querySelectorAll("#grid .card").forEach(card => {
        const btn = card.querySelector(".vote-btn"); if (!btn) return;
        const nombre = btn.dataset.vote;
        if (estaEnCd(nombre)) { card.style.display = "none"; card.dataset.ocultaPorCd = "1"; }
        else {
          delete card.dataset.ocultaPorCd;
          const coincide = coincideBusqueda(card.dataset.name, q);
          card.style.display = coincide ? "" : "none";
          if (coincide) visibles++;
        }
      });
      document.getElementById("emptySearch").hidden = visibles !== 0;
      document.getElementById("contador").textContent = quantity(visibles,local('personaje','character',''),local('personajes','characters',''),'位角色');
    }

    function refrescarBotones() {
      const v = getVote(); const r = getRescue(); const finalizada = votacionFinalizada(); const logueado = estaAutenticado();
      document.querySelectorAll("#grid .vote-btn").forEach(function(btn) {
        const nombre = btn.dataset.vote;
        btn.classList.remove("voted", "disabled", "round-closed"); btn.disabled = false;
        if (finalizada) {
          btn.textContent = tr("Ronda cerrada");
          btn.classList.add("round-closed");
          btn.disabled = true;
          return;
        }
        if (!logueado) { btn.classList.add("disabled"); btn.textContent = tr("Votar"); }
        else if (r !== "") { btn.classList.add("disabled"); btn.textContent = tr("Ya usaste tu voto en rescate"); btn.disabled = true; }
        else if (v === nombre) { btn.classList.add("voted"); btn.textContent = tr("✓ Tu voto"); btn.disabled = true; }
        else if (v !== "") { btn.classList.add("disabled"); btn.textContent = tr("Ya votaste por otro"); btn.disabled = true; }
        else { btn.textContent = tr("Votar"); }
      });
    }

    function renderCdPanel() {
      const cdList = document.getElementById("cdList");
      const r = getRescue(); const finalizada = votacionFinalizada();
      const umbral = Math.ceil(totalMiembros / 2); const logueado = estaAutenticado();
      const activos = Object.entries(cooldowns).filter(([_, cd]) => cd && cd.activo && cd.hasta > now())
        .sort((a, b) => (rescates[b[0]] || 0) - (rescates[a[0]] || 0));
      if (activos.length === 0) { cdList.innerHTML = tr("<div class=\"cd-empty\">Nadie está en la Sala de Espera.</div>"); return; }
      cdList.innerHTML = "";
      activos.forEach(([nombre, cd]) => {
        const cardOriginal = [...document.querySelectorAll("#grid .card")].find(c => {
          const b = c.querySelector(".vote-btn"); return b && b.dataset.vote === nombre;
        });
        if (!cardOriginal) return;
        const imgSrc = cardOriginal.querySelector("img").src;
        const imgAlt = cardOriginal.querySelector("img").alt;
        const votosRescate = rescates[nombre] || 0;
        const pct = Math.min(100, Math.round((votosRescate / umbral) * 100));
        const div = document.createElement("div");
        div.className = "cd-card"; div.dataset.cardName = nombre;
        div.innerHTML = safeHTML(`
        <div class="cd-badge">${tr("EN COOLDOWN")}</div>
        <div class="img-wrap"><img src="${imgSrc}" alt="${imgAlt}" loading="lazy"></div>
        <div class="name">${escapeHTML(championName(nombre))}</div>
        <div class="cd-time" data-hasta="${cd.hasta}">⏳ ${tr("calculando...")}</div>
        <div class="progress">
          <div class="progress-fill" style="width:${pct}%"></div>
          <div class="progress-text">${votosRescate} / ${umbral} ${tr("rescates")}</div>
        </div>
        <button class="salvar-btn" data-salvar="${nombre}">🔥 ${tr("SALVAR")}</button>
      `);
        cdList.appendChild(div);
      });
      cdList.querySelectorAll("img").forEach(bindLightbox);
      cdList.querySelectorAll(".salvar-btn").forEach(btn => {
        const nombre = btn.dataset.salvar;
        const imgSrc = btn.closest(".cd-card").querySelector("img").src;
        if (finalizada) { btn.classList.add("disabled"); btn.textContent = tr("Ronda cerrada"); btn.disabled = true; }
        else if (!logueado) { btn.classList.add("disabled"); btn.textContent = tr("Rescatar"); btn.addEventListener("click", mostrarLoginModal); }
        else if (r === nombre) { btn.classList.add("voted"); btn.textContent = tr("✓ Tu rescate"); btn.disabled = true; }
        else if (r !== "") { btn.classList.add("disabled"); btn.textContent = tr("Ya usaste tu rescate"); btn.disabled = true; }
        else if (getVote() !== "") { btn.classList.add("disabled"); btn.textContent = tr("Ya usaste tu voto"); btn.disabled = true; }
        else { btn.addEventListener("click", () => abrirModalRescate(nombre, imgSrc)); }
      });
      actualizarContadoresCd();
    }

    function actualizarContadoresCd() {
      document.querySelectorAll('.cd-time[data-hasta]').forEach(el => {
        const hasta = parseInt(el.dataset.hasta);
        if (!hasta) return;
        const restante = hasta - Date.now();
        if (restante <= 0) { el.textContent = tr("⏳ 0d 0h 0m 0s"); return; }
        const d = Math.floor(restante / 86400000);
        const h = Math.floor((restante % 86400000) / 3600000);
        const m = Math.floor((restante % 3600000) / 60000);
        const s = Math.floor((restante % 60000) / 1000);
        el.textContent = local(`⏳ ${d}d ${h}h ${m}m ${s}s`,`⏳ ${d}d ${h}h ${m}m ${s}s`,`⏳ ${d}天 ${h}时 ${m}分 ${s}秒`);
      });
    }
    setInterval(actualizarContadoresCd, 1000);

    const confirmBox=document.getElementById('modalConfirm');
    const oracleCheck=document.getElementById('voteOracle');
    const confirmBtn=document.getElementById('modalConfirmBtn');
    const cancelBtn=confirmBox.querySelector('.modal-btn-cancel');
    function updateVoteOracle(){
      if(!confirmBox.classList.contains('active'))return;
      const saved=prediccionesActuales[usernameActual];
      const locked=saved?.resetToken===tokenModal;
      const rescue=accionModal==='salvar';
      const choice=championName(rescue?rescatePendiente:votoPendiente);
      if(locked&&document.activeElement===oracleCheck)cancelBtn.focus({preventScroll:true});
      oracleCheck.disabled=locked;
      if(locked)oracleCheck.checked=false;
      const both=oracleCheck.checked;
      document.getElementById('voteOracleTitle').textContent=locked
        ? local('Predicción registrada','Prediction saved','已提交预测')
        : local('Predecir también con el Oráculo','Also predict with Oracle','同时使用先知预测');
      document.getElementById('voteOracleHint').textContent=locked
        ? local('Se mantiene tu elección de ','Keeping your pick of ','保留原预测 · ')+championName(saved.personaje)
        : both?choice+' · +10\u00a0PA'
        : local('Opcional · +10 PA por predecir','Optional · +10 PA for predicting','可选 · 参与预测 +10 PA');
      confirmBtn.textContent=rescue
        ? (both?local('Rescatar y predecir','Rescue & predict','救援并预测'):local('Rescatar','Rescue','救援'))
        : (both?local('Votar y predecir','Vote & predict','投票并预测'):tr('Sí, votar'));
    }
    oracleCheck.addEventListener('change',updateVoteOracle);
    function abrirModal(nombre, imgSrc, rescue=false) {
      tokenModal = resetToken;
      accionModal=rescue?'salvar':'votar';
      votoPendiente=rescue?'':nombre;
      rescatePendiente=rescue?nombre:'';
      document.getElementById("modalImg").src = imgSrc;
      const label = championName(nombre);
      document.getElementById("modalName").textContent = label;
      document.getElementById("modalImg").alt = label;
      document.getElementById('voteHeading').textContent=rescue
        ? local('Confirmá tu rescate','Confirm your rescue','确认救援')
        : local('Confirmá tu voto','Confirm your vote','确认投票');
      document.getElementById('modalText').textContent=rescue
        ? local('Este rescate usa tu único voto de la ronda y no se puede cambiar.','This rescue uses your only vote this round and cannot be changed.','救援会用掉本轮唯一的投票机会，确认后无法更改。')
        : local('Tu voto es definitivo. Si votás, ya no podrás rescatar en esta ronda.','Your vote is final. Voting uses your chance to rescue this round.','确认后无法改票，本轮也将无法参与救援。');
      confirmBtn.className='modal-btn '+(rescue?'modal-btn-cd':'modal-btn-confirm');
      const content=confirmBox.querySelector('.modal-content');
      content.classList.toggle('cd-modal',rescue);
      oracleCheck.checked=false;
      confirmBox.classList.add('active');
      updateVoteOracle();
      content.scrollTop=0;
    }
    const abrirModalRescate=(nombre,imgSrc)=>abrirModal(nombre,imgSrc,true);
    window.cerrarModal = function() {
      confirmBox.classList.remove('active');
      oracleCheck.checked=false;
      votoPendiente = ""; rescatePendiente = "";
    };
    window.confirmarVoto = function() {
      const rescue=accionModal==='salvar';
      const n=rescue?rescatePendiente:votoPendiente;
      const withOracle=oracleCheck.checked&&!oracleCheck.disabled;
      cerrarModal();
      if(n)enviarEleccion(rescue?'rescate':'voto',n,tokenModal,withOracle);
    };

    function marcarEleccion(tipo, nombre) {
      const button = tipo === 'voto'
        ? [...document.querySelectorAll('#grid [data-vote]')].find(b => b.dataset.vote === nombre)
        : [...document.querySelectorAll('#cdList [data-salvar]')].find(b => b.dataset.salvar === nombre);
      const card = button?.closest('.card,.cd-card');
      if (card) {
        const line = document.createElement('span');
        line.className = 'choice-line';
        line.setAttribute('aria-hidden','true');
        card.append(line);
        setTimeout(() => line.remove(),850);
      }
    }

    const receipts = {voto:tr("Voto registrado"),rescate:tr("Rescate registrado"),prediccion:tr("Predicción guardada")};
    function confirmarEleccion(tipo,nombre,withOracle) {
      if (tipo !== 'prediccion') marcarEleccion(tipo,nombre);
      const toast = document.createElement('div');
      toast.className = 'toast receipt ' + tipo;
      const mark = document.createElement('span');
      mark.className = 'receipt-check';
      mark.setAttribute('aria-hidden','true');
      const copy = document.createElement('span');
      const title = document.createElement('strong');
      title.textContent = !withOracle?receipts[tipo]:tipo==='voto'
        ? local('Voto y predicción registrados','Vote and prediction saved','已投票并提交预测')
        : local('Rescate y predicción registrados','Rescue and prediction saved','已救援并提交预测');
      const who = document.createElement('span');
      who.textContent = championName(nombre);
      copy.append(title, ' ', who);
      toast.append(mark,copy);
      document.getElementById('toastContainer').append(toast);
      setTimeout(() => toast.remove(),4100);
    }

    let tokenModal = "", tokenPred = "", enviando = false;
    async function enviarEleccion(tipo,nombre,token,withOracle=false) {
      if (enviando) return false;
      if (!estaAutenticado()) { mostrarLoginModal(); return false; }
      enviando = true;
      const user = usernameActual;
      try {
        await participate(db,tipo,nombre,user,usernameOriginalActual,getVoterId(),token,withOracle);
        if (usernameActual !== user || resetToken !== token) return false;
        confirmarEleccion(tipo,nombre,withOracle);
        return true;
      } catch (err) { mostrarToast(err.message, 'error'); return false; }
      finally { enviando = false; }
    }

    document.querySelectorAll("#grid .vote-btn").forEach(function(btn) {
      btn.addEventListener("click", function() {
        if (!estaAutenticado()) {
          mostrarLoginModal();
          mostrarToast(tr("Debes ingresar con tu usuario y PIN para votar."), "error");
          return;
        }
        if (votacionFinalizada()) { mostrarToast(tr("La votación ya está cerrada."), "error"); return; }
        if (getRescue() !== "") { mostrarToast(tr("Ya usaste tu voto en rescate."), "error"); return; }
        if (getVote() !== "") return;
        const nombre = btn.dataset.vote;
        if (estaEnCd(nombre)) { mostrarToast(tr("Ese personaje está en cooldown."), "error"); return; }
        const img = btn.parentElement.querySelector("img").src;
        abrirModal(nombre, img);
      });
    });

    function actualizarCountdown() {
      renderClock({ganadorRescate,ganadorFinal,ganadorMetodo,resetToken,roundUnavailable,finVotacion,now:now()});
    }

    function actualizarMantenimiento() {
      const overlay = document.getElementById('maintenanceOverlay');
      if (!overlay) return;
      const debeBloquear = mantenimientoActivo && !devBypassMantenimiento;

      if (debeBloquear) {
        const msg = document.getElementById('mantMessageText');
        if (msg) {
          msg.textContent = mantenimientoMsg && mantenimientoMsg.trim() !== ""
            ? mantenimientoMsg
            : tr("Estamos haciendo unos ajustes. Volvemos en un rato.");
        }
        overlay.classList.add('active');
        document.documentElement.classList.add('no-scroll');
        document.body.classList.add('no-scroll');
      } else {
        overlay.classList.remove('active');
        document.documentElement.classList.remove('no-scroll');
        document.body.classList.remove('no-scroll');
      }

      let aviso = document.getElementById('devBypassAviso');
      if (mantenimientoActivo && devBypassMantenimiento) {
        if (!aviso) {
          aviso = document.createElement('div');
          aviso.id = 'devBypassAviso';
          aviso.textContent = tr("🔧 MODO PRUEBAS LOCAL — el mantenimiento sigue activo para los demás usuarios");
          document.body.appendChild(aviso);
        }
      } else if (aviso) {
        aviso.remove();
      }

      if (!mantenimientoActivo) {
        devBypassMantenimiento = false;

      }
    }

    let lastCd, lastClosed;
    function cargarConfig() {
      const deadline = setTimeout(() => {
        if (!appInicializada) reportConfig(tr("La ronda todavía no respondió. Podés explorar la galería o volver a intentarlo."));
      },13500);
      onValue(ref(db,'config'), snapshot => {
        clearTimeout(deadline);
        if (!snapshot.exists()) { configureActivity(null); setShadowRound(null); reportConfig(tr("Todavía no hay una ronda configurada.")); return; }
        reportConfig();
        const cfg = snapshot.val();
        finVotacion = cfg.fin_votacion || 0;
        totalMiembros = cfg.total_miembros || 41;
        ganadorRescate = cfg.ganador_rescate || ''; ganadorFinal = cfg.ganador_final || '';
        ganadorMetodo = cfg.ganador_metodo || ''; rngTriggerAt = cfg.rng_trigger_at || 0;
        prediccionesResueltasToken = cfg.predicciones_resueltas_token || '';
        mantenimientoActivo = cfg.mantenimiento === true; mantenimientoMsg = cfg.mantenimiento_msg || '';
        if (resetToken && resetToken !== roundId(cfg)) {
          cerrarModal(); cerrarModalPrediccion(); chartCerradoPorUsuario = false; ultimoIntento = 0;
          mostrarToast(tr("Empezó una nueva ronda."));
        }
        resetToken = roundId(cfg);
        setShadowRound(cfg);
        configureActivity(cfg);
        const message = document.getElementById('mensaje');
        message.textContent = cfg.mensaje || '';
        message.classList.toggle('visible',Boolean(message.textContent.trim()));
        appInicializada = true;
        actualizarCountdown(); refrescarBotones(); aplicarVisibilidadGrid(); renderCdPanel();
        actualizarAvisoEmpate(); aplicarRanking(); renderChart(); renderBadges(); actualizarMantenimiento();
        actualizarContadorVotantes(); actualizarPrediccionRow(); revisarCierre();
      },() => { clearTimeout(deadline); setShadowRound(null); reportConfig(tr("Firebase no permitió leer la ronda. Revisá el acceso a la base de datos.")); });

      onValue(ref(db, 'cooldowns'), (snap) => {
        cooldowns = snap.val() || {};
        aplicarVisibilidadGrid(); renderCdPanel(); actualizarAvisoEmpate(); revisarCierre(); renderChart();
      });
      onValue(ref(db, 'rescates'), (snap) => {
        rescates = snap.val() || {}; renderCdPanel(); renderChart();
      });
      onValue(ref(db, 'votos'), (snap) => {
        votosActuales = snap.val() || {}; aplicarRanking();
        actualizarAvisoEmpate(); revisarCierre(); renderChart();
      });
      onValue(ref(db, 'config/rng_resultado'), (snap) => {
        if (!snap.exists()) { rngResultado = null; ocultarBannerEmpate(); return; }
        if (snap.exists()) {
          rngResultado = snap.val();
          ocultarBannerEmpate();
          const key = (rngResultado.fecha || 0) + "_" + rngResultado.ganador;
          if (key !== rngAnimacionMostradaKey && (Date.now() - (rngResultado.fecha || 0)) < 40000) {
            rngAnimacionMostradaKey = key;
            animarDados(rngResultado);
          }
        }
      });
      onValue(ref(db, 'historial'), (snap) => {
        historialActual = snap.val() || {};
        updateResults(historialActual);
        renderHallOfFame();
      });

      onValue(ref(db, 'predicciones'), (snap) => {
        prediccionesActuales = snap.val() || {};
        actualizarPrediccionRow();
        updateVoteOracle();

      });
      onValue(ref(db, 'stats_usuarios'), (snap) => {
        statsLoaded = true;
        statsUsuarios = snap.val() || {};
        renderBadges();
      });
      onValue(ref(db, 'roles'), (snap) => {
        rolesActuales = snap.val() || { lider: "", sublider: "" };
        renderBadges();
      });
      onValue(ref(db, 'config/primer_votante'), (snap) => {
        snap.val() || null;
        renderBadges();
      });



      setInterval(() => {
        const key = Object.keys(cooldowns).filter(estaEnCd).sort().join('|');
        const closed = votacionFinalizada();
        if (key !== lastCd || lastClosed !== closed) {
          lastCd = key; lastClosed = closed;
          aplicarVisibilidadGrid(); renderCdPanel(); refrescarBotones(); renderChart(); actualizarPrediccionRow();
        }
        actualizarCountdown();
        actualizarAvisoEmpate(); revisarCierre();
      }, 2000);
    }

    const participantes = {votantes:{},rescatadores:{}};
    for (const path of Object.keys(participantes)) onValue(ref(db,path), snap => {
      participantes[path] = snap.val() || {}; actualizarContadorVotantes();
    });
    function actualizarContadorVotantes() {
      if (!resetToken) { document.getElementById('votantes').textContent = roundUnavailable ? tr("Participación sin sincronizar") : tr("Consultando participación…"); return; }
      const count = new Set([...Object.keys(participantes.votantes),...Object.keys(participantes.rescatadores)]).size;
      document.getElementById('votantes').textContent = count+tr(" de ")+totalMiembros+tr(" participantes");
    }

    function calcularHallOfFame() {
      const stats = Object.create(null);
      Object.values(historialActual).forEach(h => {
        if (!h.ganador) return;
        if (!stats[h.ganador]) stats[h.ganador] = { victorias: 0, rescates: 0, votos: 0 };
        stats[h.ganador].victorias++;
        if (h.metodo === 'rescate') stats[h.ganador].rescates++;
        else stats[h.ganador].votos++;
      });
      return stats;
    }

    function renderHallOfFame() {
      const stats = calcularHallOfFame();
      const arr = Object.entries(stats).sort((a, b) => {
        if (b[1].victorias !== a[1].victorias) return b[1].victorias - a[1].victorias;
        return b[1].rescates - a[1].rescates;
      });
      const cont = document.getElementById('hallContainer');
      const grid = document.getElementById('hallGrid');
      const subtitle = document.getElementById('hallSubtitle');
      if (!arr.length) { grid.replaceChildren(); subtitle.textContent = tr("Todavía no hay victorias registradas."); cont.classList.remove('visible'); return; }
      cont.classList.add('visible');
      subtitle.textContent = local(
        `${arr.length} ${arr.length === 1 ? "campeón" : "campeones"} en la historia del clan`,
        `${arr.length} past champion${arr.length === 1 ? '' : 's'}`,`历届冠军共 ${arr.length} 位`);
      grid.innerHTML = safeHTML(arr.map(([nombre, s]) => {
        const card = [...document.querySelectorAll('#grid .card')].find(c => {
          const b = c.querySelector('.vote-btn'); return b && b.dataset.vote === nombre;
        });
        const imgSrc = (card?.querySelector('img') || document.querySelector('.clan-key .brandmark')).src;
        return `
        <div class="hall-card" role="listitem">
          <div class="hall-img-wrap"><img src="${imgSrc}" alt="${escapeHTML(championName(nombre))}" loading="lazy"></div>
          <div class="hall-name">${escapeHTML(championName(nombre))}</div>
          <div class="hall-stats">
            <span class="hall-badge wins">🏆 ${quantity(s.victorias, local('victoria','win',''), local('victorias','wins',''),'次获胜')}</span>
            ${s.rescates > 0 ? `<span class="hall-badge rescues">🔥 ${quantity(s.rescates, local('rescate','rescue',''), local('rescates','rescues',''),'次救援')}</span>` : ''}
          </div>
        </div>
      `;
      }).join(''));
    }

    window.cerrarChart = function() {
      chartCerradoPorUsuario = true;
      renderChart();
    };
    window.reabrirChart = function() {
      chartCerradoPorUsuario = false;
      renderChart();
    };

    function renderChart() {
      const cont = document.getElementById('chartContainer');
      const barsCont = document.getElementById('chartBars');
      const layout = document.getElementById('mainLayout');
      const reopenBtn = document.getElementById('chartReopenBtn');

      const debeMostrar = votacionFinalizada() || votacionCerrada();

      const ganadorActualKey = ganadorRescate || ganadorFinal || "";
      if (ganadorActualKey && ganadorActualKey !== ultimoGanadorMostrado) {
        chartCerradoPorUsuario = false;
        ultimoGanadorMostrado = ganadorActualKey;
      }
      if (!ganadorActualKey && !votacionFinalizada()) {
        ultimoGanadorMostrado = "";
        chartCerradoPorUsuario = false;
      }

      if (!debeMostrar) {
        cont.classList.remove('visible');
        layout.classList.remove('hidden');
        reopenBtn.classList.remove('visible');
        return;
      }
      if (chartCerradoPorUsuario) {
        cont.classList.remove('visible');
        layout.classList.remove('hidden');
        reopenBtn.classList.add('visible');
        return;
      }

      const esRescate = !!ganadorRescate;
      const ranking = Object.entries({...((esRescate && ganadorActualKey) ? {[ganadorActualKey]:0} : {}),...votosActuales})
        .filter(([n]) => n === ganadorActualKey || !estaEnCd(n))
        .map(([n, v]) => ({ nombre: n, votos: v || 0 }))
        .filter(x => x.votos > 0 || x.nombre === ganadorActualKey)
        .sort((a, b) => b.votos - a.votos);

      if (ranking.length === 0 && !ganadorActualKey) {
        cont.classList.remove('visible');
        layout.classList.remove('hidden');
        reopenBtn.classList.remove('visible');
        return;
      }

      let ganadores = [];
      let esEmpate = false;
      if (esRescate) {
        ganadores = [ganadorActualKey];
      } else {
        const maxVotos = ranking.length > 0 ? Math.max(...ranking.map(r => r.votos)) : 0;
        ganadores = ranking.filter(r => r.votos === maxVotos && maxVotos > 0).map(r => r.nombre);
        if (ganadorFinal) { ganadores = [ganadorFinal]; } else { esEmpate = ganadores.length > 1; }
      }

      if (ganadorActualKey) {
        const idx = ranking.findIndex(r => r.nombre === ganadorActualKey);
        if (idx > 0) {
          const [winner] = ranking.splice(idx, 1);
          ranking.unshift(winner);
        }
      }

      const totalFila = r => esRescate && r.nombre === ganadorActualKey ? rescates[r.nombre] || 0 : r.votos;
      const maxVotos = Math.max(...ranking.map(totalFila),1);

      barsCont.innerHTML = safeHTML(ranking.map((r) => {
        const pctBase = Math.max(5, (totalFila(r) / maxVotos) * 100);
        const esGanadorReal = r.nombre === ganadorActualKey;
        const estaEnEmpate = esEmpate && ganadores.includes(r.nombre);
        let rowClass = '', barClass = '', badgeHTML = '';
        if (esGanadorReal) {
          rowClass = 'is-winner'; barClass = 'winner';
          badgeHTML = esRescate ? `${tr("<span class=\"chart-badge resc\">🔥 GANADOR</span>")}` : `${tr("<span class=\"chart-badge\">👑 GANADOR</span>")}`;
        } else if (estaEnEmpate) {
          rowClass = 'is-tie'; barClass = 'tie';
          badgeHTML = `${tr("<span class=\"chart-badge tie\">⚖️ EMPATE</span>")}`;
        }
        const votosLabel = (esRescate && esGanadorReal) ? `${rescates[ganadorActualKey] || 0} 🔥` : r.votos;
        return `
        <div class="chart-row ${rowClass}">
          <div class="chart-name" title="${escapeHTML(championName(r.nombre))}">
            <div class="chart-name-text">${escapeHTML(championName(r.nombre))}</div>
            ${badgeHTML}
          </div>
          <div class="chart-bar-wrap"><div class="chart-bar ${barClass}" data-pct="${pctBase}"></div></div>
          <div class="chart-votes">${votosLabel}</div>
        </div>
      `;
      }).join(''));

      cont.classList.add('visible');
      reopenBtn.classList.remove('visible');
      layout.classList.remove('hidden');

      requestAnimationFrame(() => {
        barsCont.querySelectorAll('.chart-bar').forEach(bar => {
          const pct = parseFloat(bar.dataset.pct);
          setTimeout(() => { bar.style.width = pct + '%'; }, 50);
        });
      });
    }

    async function compartirOExportarCanvas(canvas, filename, title, text, boton, btnOriginal) {
      const blob = await new Promise(res => canvas.toBlob(res, 'image/png', 1));
      if (!blob) throw new Error(tr("No se pudo generar la imagen"));
      
      const file = new File([blob], filename, { type: 'image/png' });
      
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        try {
          await navigator.share({
            files: [file],
            title: title,
            text: text
          });
          mostrarToast(tr("Compartido con éxito 📸"), "success");
          return;
        } catch (err) {
          if (err.name !== 'AbortError') {
            console.warn('Error al compartir nativo:', err);
          } else {
            return;
          }
        }
      }
      
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a); a.click(); document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      mostrarToast(tr("¡Imagen descargada! 📸"), "success");
    }

    async function compartirComoImagen(boton) {
      const winner = ganadorRescate || ganadorFinal;
      if (!winner || boton.disabled) return;
      const original = boton.textContent;
      boton.disabled = true;
      boton.textContent = tr("Preparando imagen…");
      try {
        const portrait = document.querySelector('.winner-card img');
        await Promise.all([portrait.decode(), document.fonts.ready]);
        const canvas = document.createElement('canvas');
        canvas.width = 960; canvas.height = 1190;
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#101418'; ctx.fillRect(0,0,960,1190);
        ctx.fillStyle = '#dcfa59'; ctx.font = '800 44px "Barlow Condensed", sans-serif';
        ctx.fillText('WOOFIA XXL',48,79);
        ctx.textAlign = 'right'; ctx.fillStyle = '#d8e1d9'; ctx.font = '500 24px Barlow, sans-serif';
        ctx.fillText('AXCEND  /  LATAM',912,76);
        // Misma geometría que object-fit: cover con el borde superior fijo.
        const w = 864, h = 732;
        const scale = Math.max(w/portrait.naturalWidth,h/portrait.naturalHeight);
        const sw = w/scale, sh = h/scale;
        ctx.drawImage(portrait,(portrait.naturalWidth-sw)/2,0,sw,sh,48,116,w,h);
        ctx.textAlign = 'left'; ctx.fillStyle = '#dcfa59'; ctx.font = '500 26px Barlow, sans-serif';
        ctx.fillText(ganadorRescate ? tr("GANADOR POR RESCATE") : ganadorMetodo === 'rng' ? tr("GANADOR POR DESEMPATE") : tr("GANADOR DE LA RONDA"),48,921);
        ctx.fillStyle = '#f3f3eb'; ctx.font = '800 91px "Barlow Condensed", sans-serif';
        ctx.fillText(championName(winner).toLocaleUpperCase('es'),48,1028,864);
        const n = ganadorRescate ? rescates[winner] || 0 : votosActuales[winner] || 0;
        ctx.fillStyle = '#aeb9ba'; ctx.font = '500 32px Barlow, sans-serif';
        ctx.fillText(quantity(n,ganadorRescate?local('rescate','rescue',''):local('voto','vote',''),ganadorRescate?local('rescates','rescues',''):local('votos','votes',''),ganadorRescate?'次救援':'票'),48,1101);
        await compartirOExportarCanvas(canvas,'woofia-'+championName(winner).replaceAll(' ','-')+'.png',tr("Campeón de WOOFIA XXL"),championName(winner)+tr(" ganó la ronda."),boton,original);
      } catch (error) { mostrarToast(tr("No se pudo exportar la imagen. ")+error.message,'error'); }
      finally { boton.disabled = false; boton.textContent = original; }
    }

    async function compartirResumenComoImagen(boton) {
      const btnOriginal = boton.textContent;
      boton.disabled = true; boton.textContent = tr("⏳ Generando...");
      try {
        const ganadorActual = ganadorRescate || ganadorFinal;
        const esRescate = !!ganadorRescate;
        const ranking = Object.entries({...((esRescate && ganadorActual) ? {[ganadorActual]:0} : {}),...votosActuales})
          .filter(([n]) => n === ganadorActual || !estaEnCd(n))
          .map(([n, v]) => ({ nombre: n, votos: v || 0 }))
          .filter(x => x.votos > 0 || x.nombre === ganadorActual)
          .sort((a, b) => b.votos - a.votos);

        if (ganadorActual) {
          const idx = ranking.findIndex(r => r.nombre === ganadorActual);
          if (idx > 0) { const [w] = ranking.splice(idx, 1); ranking.unshift(w); }
        }
        if (ranking.length === 0) throw new Error(tr("No hay datos"));

        const totalFila = r => esRescate && r.nombre === ganadorActual ? rescates[r.nombre] || 0 : r.votos;
        const maxVotos = Math.max(...ranking.map(totalFila),1);
        const W = 1200;
        const rowH = 68;
        const headerH = 260;
        const footerH = 180; 
        const H = headerH + ranking.length * rowH + footerH;

        const canvas = document.createElement('canvas');
        canvas.width = W; canvas.height = H;
        const ctx = canvas.getContext('2d');

        const grad = ctx.createLinearGradient(0, 0, W, H);
        grad.addColorStop(0, '#0f1020'); grad.addColorStop(0.5, '#1a1c30'); grad.addColorStop(1, '#0f1020');
        ctx.fillStyle = grad; ctx.fillRect(0, 0, W, H);

        ctx.fillStyle = 'rgba(245,197,66,0.12)';
        for (let i = 0; i < 80; i++) {
          const x = Math.random() * W, y = Math.random() * H, r = Math.random() * 2;
          ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
        }

        ctx.strokeStyle = '#f5c542'; ctx.lineWidth = 6;
        ctx.strokeRect(20, 20, W - 40, H - 40);

        ctx.textAlign = 'center';
        ctx.fillStyle = '#f5c542';
        ctx.font = 'bold 56px "Segoe UI", Arial, sans-serif';
        ctx.shadowColor = 'rgba(245,197,66,0.6)'; ctx.shadowBlur = 20;
        ctx.fillText(tr("📊 RESULTADOS FINALES"), W / 2, 100);
        ctx.shadowBlur = 0;

        ctx.fillStyle = '#9aa0b5';
        ctx.font = '32px "Segoe UI", Arial, sans-serif';
        const subtitulo = ganadorActual
          ? (esRescate ? `${tr("🔥 Ganador: ")}${championName(ganadorActual)}` : (ganadorMetodo === 'rng' ? `${tr("🎲 Ganador por dados: ")}${championName(ganadorActual)}` : `${tr("🏆 Ganador: ")}${championName(ganadorActual)}`))
          : tr("Votación cerrada");
        ctx.fillText(subtitulo, W / 2, 175);

        ctx.strokeStyle = 'rgba(245,197,66,0.25)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(80, 215);
        ctx.lineTo(W - 80, 215);
        ctx.stroke();

        let y = headerH;
        const barX = 380;
        const barW = 620;
        const barH = 46;

        ranking.forEach((r) => {
          const esGanador = r.nombre === ganadorActual;

          if (esGanador) {
            ctx.textAlign = 'left';
            ctx.font = '32px "Segoe UI", Arial, sans-serif';
            ctx.fillStyle = '#f5c542';
            ctx.fillText('👑', 40, y + barH / 2 + 12);
          }

          ctx.textAlign = 'right';
          ctx.fillStyle = esGanador ? '#f5c542' : '#eee';
          ctx.font = esGanador ? 'bold 28px "Segoe UI", Arial, sans-serif' : '26px "Segoe UI", Arial, sans-serif';
          let nombre = championName(r.nombre);
          if (nombre.length > 20) nombre = nombre.slice(0, 19) + '…';
          ctx.fillText(nombre, barX - 24, y + barH / 2 + 10);

          ctx.fillStyle = 'rgba(0,0,0,0.4)';
          ctx.fillRect(barX, y, barW, barH);

          const pct = Math.max(0.05,totalFila(r) / maxVotos);
          const grad2 = ctx.createLinearGradient(barX, 0, barX + barW * pct, 0);
          if (esGanador) {
            grad2.addColorStop(0, '#f5c542'); grad2.addColorStop(0.5, '#ff9800'); grad2.addColorStop(1, '#e91e63');
          } else {
            grad2.addColorStop(0, 'rgba(245,197,66,0.65)'); grad2.addColorStop(1, 'rgba(255,152,0,0.5)');
          }
          ctx.fillStyle = grad2;
          ctx.fillRect(barX, y, barW * pct, barH);

          ctx.textAlign = 'left';
          ctx.fillStyle = esGanador ? '#f5c542' : '#9aa0b5';
          ctx.font = esGanador ? 'bold 26px "Segoe UI", Arial, sans-serif' : '24px "Segoe UI", Arial, sans-serif';
          const votosLabel = esRescate && esGanador ? `${rescates[r.nombre] || 0}🔥` : `${r.votos}`;
          ctx.fillText(votosLabel, barX + barW + 24, y + barH / 2 + 10);

          y += rowH;
        });

        ctx.strokeStyle = 'rgba(245,197,66,0.25)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(80, H - 120);
        ctx.lineTo(W - 80, H - 120);
        ctx.stroke();

        ctx.textAlign = 'center';
        ctx.fillStyle = 'rgba(154,160,181,0.85)';
        ctx.font = 'bold 28px "Segoe UI", Arial, sans-serif';
        ctx.fillText('WOOFIA XXL · AXCEND LATAM', W / 2, H - 75);
        ctx.font = '22px "Segoe UI", Arial, sans-serif';
        const totalVotos = ranking.reduce((a, b) => a + b.votos, 0);
        ctx.fillText(local(`Total de votos · ${totalVotos}`,`Total votes · ${totalVotos}`,`共 ${totalVotos} 票`), W / 2, H - 35);

        const filename = `axcend-resumen-${Date.now()}.png`;
        await compartirOExportarCanvas(canvas, filename, tr("Resultados de WOOFIA XXL"), tr("Resumen de la votación"), boton, btnOriginal);

      } catch (err) {
        console.error('Share resumen fail:', err);
        mostrarToast(tr("No se pudo generar el resumen: ") + (err.message || tr("error desconocido")), "error");
      } finally {
        boton.disabled = false; boton.textContent = btnOriginal;
      }
    }
    window.compartirResumenComoImagen = compartirResumenComoImagen;

    window.abrirModalPrediccion = function() {
      if (!estaAutenticado()) {
        mostrarLoginModal();
        mostrarToast(tr("Debes ingresar con tu usuario y PIN para poder predecir."), "error");
        return;
      }
      if (votacionFinalizada()) { mostrarToast(tr("La votación ya está cerrada. No puedes predecir."), "error"); return; }
      if (prediccionesActuales[usernameActual] && prediccionesActuales[usernameActual].resetToken === resetToken) {
        mostrarToast(tr("Ya predijiste en esta ronda."), "error"); return;
      }
      tokenPred = resetToken;
      personajeSeleccionadoPred = null;
      document.getElementById("predSearch").value = "";
      renderPredList();
      document.getElementById("predConfirmBtn").disabled = true;
      document.getElementById("modalPrediccion").classList.add("active");
    };
    window.cerrarModalPrediccion = function() {
      document.getElementById("modalPrediccion").classList.remove("active");
      personajeSeleccionadoPred = null;
    };
    window.filtrarPredList = function() { renderPredList(); };
    function renderPredList() {
      const q = (document.getElementById("predSearch").value || "").toLowerCase().trim();
      const list = document.getElementById("predList");
      const listFiltered = roster.filter(p => coincideBusqueda(p.toLowerCase(), q));
      list.innerHTML = safeHTML(listFiltered.map(p => {
        const enCd = estaEnCd(p);
        const cardOrig = [...document.querySelectorAll("#grid .card")].find(c => {
          const b = c.querySelector(".vote-btn"); return b && b.dataset.vote === p;
        });
        const imgSrc = cardOrig ? cardOrig.querySelector("img").src : '';
        const sel = p === personajeSeleccionadoPred ? ' selected' : '';
        return `
        <button type="button" class="pred-item${enCd ? ' en-cd' : ''}${sel}" aria-pressed="${Boolean(sel)}" data-personaje="${p}">
          <img src="${imgSrc}" alt="${escapeHTML(championName(p))}" loading="lazy">
          <span class="pred-name">${escapeHTML(championName(p))}</span>
        </button>
      `;
      }).join(''));
      list.querySelectorAll('.pred-item').forEach(el => {
        el.addEventListener('click', () => {
          personajeSeleccionadoPred = el.dataset.personaje;
          list.querySelectorAll('.pred-item').forEach(i => i.classList.remove('selected'));
          el.classList.add('selected');
          list.querySelector('[aria-pressed="true"]')?.setAttribute('aria-pressed','false');
          el.setAttribute('aria-pressed','true');
          document.getElementById("predConfirmBtn").disabled = false;
        });
      });
    }
    window.confirmarPrediccion = async function() {
      if (!personajeSeleccionadoPred) return;
      const btn = document.getElementById('predConfirmBtn');
      btn.disabled = true; btn.textContent = tr("Guardando…");
      try { if (await enviarEleccion('prediccion',personajeSeleccionadoPred,tokenPred)) cerrarModalPrediccion(); }
      finally { btn.disabled = !personajeSeleccionadoPred; btn.textContent = tr("Confirmar predicción"); }
    };

    function actualizarPrediccionRow() {
      const btn = document.getElementById('btnPredecir');
      const conCuenta = estaAutenticado();
      const pred = conCuenta ? prediccionesActuales[usernameActual] : null;
      const registrada = Boolean(pred && pred.resetToken === resetToken);
      const cerrada = votacionFinalizada();
      const resuelta = registrada && cerrada && pred.resuelta;

      let titulo = tr("Predecir ganador");
      let nota = conCuenta ? tr("Una vez por ronda") : tr("Ingresá para elegir");
      let marca = '↗';
      if (registrada) {
        titulo = championName(pred.personaje);
        nota = resuelta ? (pred.acertada ? tr("¡Acertaste!") : tr("Sin acierto")) : tr("Registrada");
        marca = resuelta && !pred.acertada ? '×' : '✓';
      } else if (cerrada) {
        nota = tr("Ronda cerrada");
        marca = '';
      }

      document.getElementById('oracleLabel').textContent = registrada ? tr("Tu predicción") : tr("Oráculo");
      document.getElementById('oracleTitle').textContent = titulo;
      document.getElementById('oracleNote').textContent = nota;
      document.getElementById('oracleMark').textContent = marca;
      btn.closest('.round-activities').classList.toggle('round-closed', cerrada);
      btn.classList.toggle('oracle-hit', Boolean(resuelta && pred.acertada));
      btn.disabled = registrada || cerrada;
      btn.setAttribute('aria-controls', conCuenta ? 'modalPrediccion' : 'loginOverlay');
      btn.hidden = false;
    }

    function calcularRescatistaTop() {
      const arr = Object.entries(statsUsuarios).map(([u, s]) => ({ u, r: (s && s.rescates_emitidos) || 0 })).filter(x => x.r > 0);
      if (arr.length === 0) return [];
      const max = Math.max(...arr.map(x => x.r));
      return arr.filter(x => x.r === max).map(x => x.u);
    }

    function esSubLider(roles, username) {
      if (!roles || !roles.sublider || !username) return false;
      const s = roles.sublider;
      if (typeof s === 'string') return s === username;
      if (typeof s === 'object') return !!s[username];
      return false;
    }

    document.getElementById('profileLink').addEventListener('click', () => {
      const panel = document.getElementById('userPanel');
      const accent = getComputedStyle(panel).getPropertyValue('--accent').trim();
      animate(panel,[{boxShadow:'0 0 0 2px ' + accent},{boxShadow:'0 0 0 2px transparent'}],650);
    });
    function checkNewBadges() {
      if (!statsLoaded) return;
      if (!estaAutenticado()) { prevBadgeStats = null; return; }
      const stats = statsUsuarios[usernameActual] || {};
      const current = {
        oraculo: stats.predicciones_acertadas || 0,
        primerVoto: stats.primer_voto_ronda || 0
      };
      if (prevBadgeStats === null) { prevBadgeStats = current; return; }
      if (current.oraculo > prevBadgeStats.oraculo) {
        mostrarToast(local('¡Nueva medalla de Oráculo!','Oracle medal earned!','获得先知勋章！')+' ×'+current.oraculo,'oracle','oraculo');
      }
      if (current.primerVoto > prevBadgeStats.primerVoto) {
        mostrarToast(local('¡Primer voto de la ronda!','First vote of the round!','本轮首票！')+' ×'+current.primerVoto,'badge','primer-voto');
      }
      prevBadgeStats = current;
    }

    document.addEventListener('shadowmedal',renderBadges);
    function renderBadges() {
      const panel = document.getElementById('userPanel');
      const nameEl = document.getElementById('upName');

      const layout = document.getElementById('mainLayout');
      if (!panel) return;

      if (!estaAutenticado()) {
        panel.style.display = 'none';
        if (layout) layout.classList.add('no-user');
        prevBadgeStats = null;

        return;
      }
      panel.style.display = 'flex';
      if (layout) layout.classList.remove('no-user');

      const nombreMostrar = usernameOriginalActual || usernameActual;
      if (nameEl) nameEl.textContent = nombreMostrar;

      refreshActivity(statsUsuarios[usernameActual]||{},{
        leader:rolesActuales.lider===usernameActual,deputy:esSubLider(rolesActuales,usernameActual),
        top:calcularRescatistaTop().includes(usernameActual),
        boyfriend:hasBoyFriend(),cert:Math.floor(shadowMarks()/certificateSize)
      },statsUsuarios,statsLoaded);
      checkNewBadges();
    }

    function actualizarAvisoEmpate() {
      const el = document.getElementById('empateAviso');
      if (ganadorRescate || ganadorFinal || !votacionCerrada() || rngResultado) { ocultarBannerEmpate(); return; }
      const emp = obtenerEmpateLocal();
      if (!emp) { ocultarBannerEmpate(); return; }
      if (rngTriggerAt > 0) {
        const restante = Math.max(0, rngTriggerAt - Date.now());
        const seg = Math.ceil(restante / 1000);
        const mm = String(Math.floor(seg / 60)).padStart(2, '0');
        const ss = String(seg % 60).padStart(2, '0');
        const nombres = emp.empatados.map(x => `<strong>${escapeHTML(championName(x.nombre))}</strong>`).join(' · ');
        el.innerHTML = safeHTML(`
        ⚖️ <strong>${tr("¡EMPATE DETECTADO!")}</strong><br>
        <span style="font-size:13px">${nombres} ${tr("están igualados con")} <strong>${emp.maxVotos}</strong> ${tr("votos cada uno.")}</span><br>
        <span style="font-size:13px;display:block;margin-top:8px">🎲 ${tr("El ganador se decidirá por")} <strong>${tr("lanzamiento de dados")}</strong>.<br>${tr("¡No te lo pierdas!")}</span>
        <div class="emp-countdown" id="empCountdown">${mm}:${ss}</div>
        <div class="emp-note">${tr("Desempate automático en vivo para todo el clan")}</div>
      `);
        el.classList.add('visible');
      } else {
        const nombres = emp.empatados.map(x => `<strong>${escapeHTML(championName(x.nombre))}</strong>`).join(' · ');
        el.innerHTML = safeHTML(`
        ⚖️ <strong>${tr("¡EMPATE DETECTADO!")}</strong><br>
        <span style="font-size:13px">${nombres} ${tr("con")} <strong>${emp.maxVotos}</strong> ${tr("votos cada uno.")}</span><br>
        <span style="font-size:13px;display:block;margin-top:8px">🎲 ${tr("Programando desempate por dados...")}</span>
      `);
        el.classList.add('visible');
      }
    }
    function ocultarBannerEmpate() { document.getElementById('empateAviso').classList.remove('visible'); }

    let finalizando = false, ultimoIntento = 0;
    async function revisarCierre() {
      if (!appInicializada || !resetToken || !votacionFinalizada() || finalizando || now()-ultimoIntento < 2500) return;
      const ganador = ganadorRescate || ganadorFinal;
      if (ganador && prediccionesResueltasToken === resetToken && historialActual[resetToken+'_'+ganador]) return;
      if (!ganadorRescate && !ganadorFinal && (!Object.values(votosActuales).some(v=>v>0) || rngTriggerAt > now())) return;
      finalizando = true; ultimoIntento = now();
      try { await settle(db,'auto',resetToken); }
      catch (error) { console.warn('Cierre pendiente:',error.message); }
      finally { finalizando = false; }
    }

    async function animarDados(resultado) {
      if (rngAnimacionEnCurso) return;
      rngAnimacionEnCurso = true;
      const overlay = document.getElementById('diceOverlay');
      const grid = document.getElementById('diceGrid');
      const roundInfo = document.getElementById('diceRoundInfo');
      const status = document.getElementById('diceStatus');
      overlay.classList.add('active');
      status.className = "dice-status";
      const totalRondas = resultado.rondas.length;
      for (let i = 0; i < totalRondas && !reducedMotion.matches; i++) {
        const ronda = resultado.rondas[i];
        roundInfo.textContent = local('Ronda','Round','轮次')+' '+ronda.ronda+' / '+totalRondas;
        status.textContent = `${tr("Tirando dados...")}`;
        status.className = "dice-status";
        grid.innerHTML = '';
        const diceElements = {};
        ronda.candidatos.forEach(c => {
          const die = document.createElement('div');
          die.className = 'dice-die rolling';
          die.innerHTML = safeHTML(`<div class="die-name">${escapeHTML(championName(c))}</div><div class="die-face">?</div>`);
          grid.appendChild(die);
          diceElements[c] = die;
        });
        const rollDuration = 1800;
        const startTime = Date.now();
        await new Promise(resolve => {
          const interval = setInterval(() => {
            if (reducedMotion.matches || Date.now() - startTime >= rollDuration) { clearInterval(interval); resolve(); return; }
            Object.values(diceElements).forEach(die => {
              die.querySelector('.die-face').textContent = 1 + Math.floor(Math.random() * 6);
            });
          }, 70);
        });
        ronda.candidatos.forEach(c => {
          diceElements[c].classList.remove('rolling');
          diceElements[c].querySelector('.die-face').textContent = ronda.tiradas[c];
        });
        const maxRoll = Math.max(...Object.values(ronda.tiradas));
        const winnersThisRound = ronda.candidatos.filter(c => ronda.tiradas[c] === maxRoll);
        const losers = ronda.candidatos.filter(c => ronda.tiradas[c] !== maxRoll);
        losers.forEach(c => diceElements[c].classList.add('eliminated'));
        winnersThisRound.forEach(c => diceElements[c].classList.add('winner'));
        if (winnersThisRound.length === 1) status.textContent =  '🏆 '+championName(winnersThisRound[0])+local(' gana la ronda!',' wins the round!',' 赢了！');
        else status.textContent = local('Empate','Tie','平局')+' · '+winnersThisRound.map(championName).join(local(', ', ', ', '、'))+local('. Nueva ronda…','. Rolling again…','。重新掷骰…');
        await new Promise(r => setTimeout(r, winnersThisRound.length === 1 ? 1700 : 1200));
      }
      roundInfo.textContent = `${tr("🎲 RESULTADO FINAL 🎲")}`;
      status.className = "dice-status winner-text";
      status.textContent='🏆 '+local('Ganador','Winner','冠军')+' · '+championName(resultado.ganador)+' 🏆';
      if (reducedMotion.matches) {
        grid.replaceChildren();
        const finalRound = resultado.rondas.at(-1);
        for (const name of finalRound?.candidatos || []) {
          const die = document.createElement('div');
          die.className = 'dice-die' + (name === resultado.ganador ? ' winner' : '');
          die.textContent = championName(name) + ' · ' + finalRound.tiradas[name];
          grid.append(die);
        }
      }
      await new Promise(r => setTimeout(r, 3500));
      overlay.classList.remove('active');
      rngAnimacionEnCurso = false;
    }

    function construirWinnerCard(original, variante, metodo, oficial) {
      const card = document.createElement('article');
      card.className = 'winner-card ' + variante;
      const frame = original.querySelector('.img-wrap').cloneNode(true);
      const image = frame.querySelector('img');
      image.loading = 'eager';
      const open = () => { lightboxImages = [image]; lightboxIndex = 0; abrirLightbox(); };
      image.addEventListener('click',open);
      image.addEventListener('keydown',e => {
        if (['Enter',' '].includes(e.key)) { e.preventDefault(); open(); }
      });
      const details = document.createElement('div');
      details.className = 'award-details';
      const medal = document.createElement('div');
      medal.className = 'award-medal';
      medal.setAttribute('aria-hidden','true');
      const star = document.createElement('span');
      star.textContent = '★';
      medal.append(star);
      const title = document.createElement('div');
      title.className = 'award-title';
      title.textContent = oficial ? tr("Campeón de la ronda") : tr("Recuento en curso");
      const name = document.createElement('h2');
      name.className = 'name';
      paintChampionName(name, original.querySelector('.name').textContent);
      const method = document.createElement('div');
      method.className = 'winner-method';
      method.textContent = metodo;
      details.append(medal,title,name,method);
      if (oficial) {
        const share = document.createElement('button');
        share.type = 'button';
        share.className = 'share-btn';
        share.textContent = tr("Compartir galardón");
        share.addEventListener('click',() => compartirComoImagen(share));
        details.append(share);
      }
      card.append(frame,details);
      return card;
    }

    function aplicarRanking() {
      const container = document.getElementById('winnerContainer');
      const oficial = Boolean(ganadorRescate || ganadorFinal);
      let nombre = ganadorRescate || ganadorFinal;
      if (!nombre && votacionCerrada() && !obtenerEmpateLocal()) nombre = calcularRankingLocal()[0]?.nombre;
      const variante = ganadorRescate ? 'rescue-winner' : ganadorMetodo === 'rng' ? 'rng-winner' : 'vote-winner';
      const key = nombre ? JSON.stringify([resetToken,nombre,variante,oficial]) : '';
      if (container.dataset.award === key) return;
      stopWatchingAward();
      container.dataset.award = key;
      container.replaceChildren();
      const original = nombre && [...document.querySelectorAll('#grid .vote-btn')].find(b => b.dataset.vote === nombre)?.closest('.card');
      container.classList.toggle('visible',Boolean(original));
      if (!original) return;
      const metodo = ganadorRescate ? tr("Rescate completado") : variante === 'rng-winner' ? tr("Ganó el desempate") : tr("Elección del clan");
      const card = construirWinnerCard(original,variante,metodo,oficial);
      container.append(card);
      if (oficial) presentAward(card,key);
    }

    function useShortcut(digits,openTab=false) {
      if (digits.endsWith('2552321')) {
        if (openTab) {
          const panel = window.open('./admin.html','_blank');
          if (panel) panel.opener = null;
          else window.location.assign('./admin.html');
        } else window.location.assign('./admin.html');
        return true;
      }
      if (mantenimientoActivo && digits.endsWith('014789')) {
        devBypassMantenimiento = !devBypassMantenimiento;
        actualizarMantenimiento();
        mostrarToast(devBypassMantenimiento ? tr("Modo de pruebas activo en esta pestaña.") : tr("Modo de pruebas desactivado."), 'success');
        return true;
      }
      return false;
    }
    document.addEventListener('keydown',event => {
      if (event.target.closest?.('input,textarea,[contenteditable="true"]') || event.ctrlKey || event.metaKey || event.altKey) return;
      shortcutBuffer = /^[0-9]$/.test(event.key) ? (shortcutBuffer + event.key).slice(-7) : '';
      if (useShortcut(shortcutBuffer,true)) shortcutBuffer = '';
    });
    const codeDialog = document.getElementById('clanCode');
    const digitsInput = document.getElementById('clanDigits');
    for (const crest of document.querySelectorAll('.clan-key')) {
      let taps = 0, lastTap = 0;
      crest.addEventListener('click',() => {
        const at = Date.now();
        taps = at-lastTap < 850 ? taps+1 : 1;
        lastTap = at;
        if (taps === 3) {
          taps = 0;
          digitsInput.value = '';
          codeDialog.showModal();
          digitsInput.focus();
        }
      });
    }
    codeDialog.querySelector('form').addEventListener('submit', event => {
      event.preventDefault();
      const digits = digitsInput.value;
      digitsInput.value = '';
      codeDialog.close();
      if (event.submitter?.value !== 'cancel') useShortcut(digits);
    });

    // INICIALIZACIÓN DE SESIÓN Y COMPONENTES
    setupAllPinToggles();
    setupNumericInputs();

    const storedUser = getUsername();
    const storedOriginal = getUsernameOriginal();
    const sessionUser = session.getItem(SESSION_AUTH_KEY);

    if (sessionUser) {
      usernameActual = sessionUser;
      usernameOriginalActual = session.getItem(USER_ORIG_KEY) || (storedUser === sessionUser ? storedOriginal : sessionUser);
      obtenerUsuario(usernameActual).then(u => {
        if (!u || !u.pin_hash) {
          session.removeItem(SESSION_AUTH_KEY);
          session.removeItem(USER_ORIG_KEY);
          if (!u) {
            clearAccountTheme(sessionUser);
            session.removeItem(VOTE_KEY+":"+sessionUser);
            session.removeItem(RESCUE_KEY+":"+sessionUser);
            if (getUsername() === sessionUser) {
              preferences.removeItem(USER_KEY);
              preferences.removeItem(USER_ORIG_KEY);
            }
          }
          usernameActual = "";
          usernameOriginalActual = "";
          actualizarBotonLogin();
          mostrarLoginModal();
        } else {
          usernameOriginalActual = u.nombreOriginal || usernameOriginalActual;
          iniciarListenerUsuario();
          actualizarHeaderUsuario();
          refrescarBotones();
          renderCdPanel();
          renderBadges();
          actualizarPrediccionRow();
        }
      }).catch(() => { actualizarBotonLogin(); mostrarToast(tr("No se pudo comprobar la sesión. Volvé a conectar."), "error"); });
    } else {
      usernameActual = "";
      usernameOriginalActual = "";
      actualizarBotonLogin();
    }

    document.addEventListener('roundconnection', () => { actualizarCountdown(); actualizarContadorVotantes(); });
    cargarConfig();
    document.getElementById('fileHelp').hidden = true;
    refrescarBotones();
    actualizarContadorVotantes();
    setInterval(actualizarCountdown, 1000);
    document.dispatchEvent(new Event('woofia-ready'));

})();
