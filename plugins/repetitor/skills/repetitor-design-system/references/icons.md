# Иконки (v1.29.0)

122 иконки, страница Icons (1:98). Все 24×24, контур 2 px, скруглённые концы, цвет контура привязан к `text/primary`. Внутри каждой один векторный слой `glyph`.

Правила:
- Иконку вставляют экземпляром компонента, размер 24 (для звезды рейтинга 16).
- В кнопках и полях иконку меняют через INSTANCE_SWAP (`Icon#2:66` у Button). Вариант на каждую иконку не создают.
- Цвет иконки меняют заливкой контура слоя `glyph`, привязывая переменную: `inst.children[0].strokes = [setBoundVariableForPaint(p, 'color', textVar)]`. Подпись и иконка рядом всегда одного цвета.
- Иконок нет в наборе: не рисуй свои, а выбери ближайшую из списка или скажи, что иконки нет (см. «Чего нет» в SKILL.md).

| Имя | ID | key |
|---|---|---|
| Actions/Plus | 1:111 | a52e390ad9583d72c09a467dc14f14da4687695e |
| Actions/Search | 1:114 | 0ee912a6c5b615d6d0d46019622656dc39d26db9 |
| Actions/Check | 1:117 | 40c3117c2652793a7a3106824e3b2c3124c0a7d8 |
| Actions/Close | 1:120 | a86c9015a765b16b103e5f74d02cc727b99573ab |
| Actions/Eye | 1:123 | 3618263f1e93be3cb24ec7eedae477a415fbca48 |
| Arrows/Arrow Right | 1:126 | 053e340a0ed773f2cbe04ba9b69c9dad3d9abf80 |
| Arrows/Arrow Left | 1:129 | c7c102724a6868bb9704ec9085a6ee4b1648e8e6 |
| Arrows/Chevron Right | 1:132 | 345c0b83da68e1e75feacf192beb2d42e1bbffb9 |
| Arrows/Chevron Down | 1:135 | 28fe719766ff13f6db66e78e35a13b81572ae790 |
| Content/Star | 1:138 | ab1b4ac001de62d2f874998a8e1bc078e66f297d |
| Content/Calendar | 1:141 | 958b4c60870bc37505a76febed85424313b2610d |
| Content/Clock | 1:144 | 3012a45b519e74493e323e1e937a51a301538a8b |
| Content/Bookmark | 1:147 | 9d2242e8c8089f5d23b9b922d59631ca8319f2fb |
| Content/Message | 1:150 | c322ba5d4dc34ed5d4d835ef930440aeaa7b3b52 |
| Navigation/Home | 1:153 | 7baaacafeb44ced1c1226c5b5e36c6c4b5679322 |
| Navigation/User | 1:156 | f06f081078b1ba27591b8246758f82a3e3bd48ed |
| Navigation/Bell | 1:159 | 7149e48c120fa5fa9fbf2c476dadf206e58b4e61 |
| Status/Spinner | 1:162 | fa730127d32c9a5017a941f9c90b8d716c549d54 |
| Actions/Filter | 24:603 | c8d529946e1a499f8b0bcb6dd3360304974e4d50 |
| Actions/More | 24:606 | 5eb605d4597c4b5011120ce64902561bba5f5721 |
| Actions/Edit | 24:609 | df041838a0b65f71a13abae07424e5f745019a73 |
| Actions/Trash | 24:612 | 72482644709d18c2ef7f594980cdf2edd336b988 |
| Actions/Lock | 24:618 | 6f7494bb796c73810caa90611ac7bb4fd83b1d7e |
| Actions/Qr Code | 24:626 | 6b452d6179a4622b8763e9188b26683fa5497fd2 |
| Arrows/Arrow Up | 24:629 | 6e0fef2c59a1b8435e22d1aac281db2e3b18356d |
| Arrows/Arrow Down | 24:632 | 4e4620933c31435858974755223dcc97a364d925 |
| Arrows/Arrow Up Right | 24:635 | 4c81cbf92b999a6f0b8e37ff09501c9fb1703840 |
| Content/Heart | 24:638 | f785900570aa7b36a7a46c7bb09cb4e46162d006 |
| Content/Bag | 24:641 | 0afe85182a2ef1d3b24ccbb1575d555995f6f4c2 |
| Finance/Card | 24:647 | 4ada1160051432834ce84fab60007abac200379a |
| Finance/Wallet | 24:653 | ff643f3cf8572502bb67d9c79e775f161f4a1eb5 |
| Status/Info | 24:659 | daf0430f91b5645cada06b2faf949701d8884b22 |
| Content/Map Pin | 30:906 | 3748f53c217144b25a4185cbe375fdf6e6688372 |
| Content/Users | 30:913 | 1b0b0dcbc7d988ce7ef2799d88b38aed32b583a7 |
| Content/Image | 30:920 | c9e2678c8dc66b590867fa221cead4035a9408cd |
| Actions/Phone | 38:4 | 974af465db5288fd51d845ce14cccda240f0a542 |
| Status/Check Circle | 38:10 | 8c30c91a21069e55cd570fd8b33ec6dcce0df8c2 |
| Content/Medical Cross | 38:16 | f0b00f4cb8eaf9dd10cc9ca3898a883aa3f5ec9b |
| Actions/Share | 44:33 | 873aae1b262f8c4a72afd79e11622192c2f74ed0 |
| Content/Wifi | 44:39 | f694834e6ebc37f38ffe6fb53597f3c8103df8d5 |
| Content/Bed | 44:42 | 1c12c581b2ac86f33e8e44bf4c6782ba7fa1c533 |
| Content/Area | 44:48 | 34ecb657eb23148a5c981ba8170de521d965b688 |
| Content/Car | 44:56 | 61eedbdff2491d22cfccc3ffdcad36792bd1974e |
| Content/Heart Filled | 44:59 | 5c264013d3bc9a76eca74ac68400fd410bf3afec |
| Content/Bookmark Filled | 100:52 | 71dfd440a1a962e05a1a779921d8c9144afa89a5 |
| Content/Star Filled | 129:2 | 4b79abad5fbd7781e3efa01f9b43a5a7f3b59781 |
| Content/Flame | 50:34 | d908b36af5f1e09103fa5a1050836d8b259863b3 |
| Content/Book | 50:40 | 8d98a547479677182ec3740826378fcc434fa411 |
| Content/Trophy | 50:49 | c7fc8fd9de6dda0d33b57584f82d28bb711376ff |
| Content/Globe | 50:56 | 63eec4fdf24a646f3aaa1b39e7cc1b6716f70c8f |
| Actions/Settings | 50:66 | 4dc1487852183ad1b7e189c6f97f03a7a5a0c4d4 |
| Content/Volume | 50:73 | af1c131407535056a94b38b9ab6534f5ecb34b5d |
| Actions/Close Circle | 50:80 | 2601202b8a2c899ca48714f33f357a103bdfd221 |
| Content/Plane | 59:2449 | 4bef0b1a1c07b37bea7f4b2cdcfd4fece31bcec4 |
| Arrows/Swap Vertical | 59:2455 | 007bb8d5d7bed4f03bb4ef422f0d4c585b4f1ead |
| Actions/Minus | 59:2461 | 66658991df7b7e975fb12da4d25390bda1e68f46 |
| Content/Folder | 69:2 | 799294680ff416f2c941aec1309db2ed0e66d3a7 |
| Content/Bar Chart | 69:8 | ccf110cf135d3e7c3f5ece43c4cdf0328e9b51ff |
| Actions/Repeat | 69:14 | 75b12d4b6568655c18aa3b5e9799fc65af398802 |
| Content/Flag | 69:20 | a616f456a0eaf61cccec734a754ee7f9dc92aea9 |
| Content/Play | 76:75 | 81d0f4178e680e6a53b9706a537dd025fa6fc6f2 |
| Content/Pause | 76:81 | 3d6cd283070d0c4d0cda8a70e3429576d1647f1d |
| Content/Skip Forward | 76:87 | 7873f59582793befbc14402961b5054de03a030d |
| Content/Skip Back | 76:93 | 036e6236a01b43300454190f9c32ec1e58243db6 |
| Actions/Download | 76:99 | 9c3b95b245c5b86c592a5028c3697590f1c414b0 |
| Content/Headphones | 76:105 | cb12a383f427c946514317e141ef2ceec33b3c86 |
| Content/Mic | 76:111 | eeacfd2da8373896c686e6aa635549372661c115 |
| Content/Lightbulb | 110:121 | ee699bffd675a4d137e79246255eb77939b7cdf9 |
| Content/Thermometer | 110:124 | 34d58d6d898d41982a82c7cdcd4890c5c3bd7bfc |
| Actions/Power | 110:127 | 4a17e8fdf4c190e121b705ae7a7e8289f5fb0d16 |
| Content/Bolt | 110:130 | 2bd7c3ed9bddb2b482f2a788e35db67094d096a3 |
| Content/Droplet | 110:133 | b1fe518e2d9bcedd2e6bb177a8c6eb5016544f2a |
| Content/Camera | 110:136 | cb7b0364471597c5bd47ae68dab1e8ecedb63235 |
| Content/Tv | 110:139 | d237a624f1fcb25b20571d2b9776e65efea0b622 |
| Actions/Phone Off | 115:4 | 77db7d77a1934ea25240baa3e0da64bee13f1f0b |
| Health/Pill | 156:14841 | a69655d4a84c3b417c22a08716dbb61ecfbe28d7 |
| Health/Syringe | 156:14851 | 48b8939a2470d5d8f57b27c936d22a6cbaaacdbd |
| Health/Thermometer | 156:14856 | 617f99d374ba761b46d35b6568b26b3b13cc9da2 |
| Health/Stethoscope | 156:14865 | b0f83c1678967dbb56ded3b802c51f42e90a0eeb |
| Health/Pulse | 156:14870 | 3130acc593de82ce0be67590cb3bbd2dba312264 |
| Content/Sun | 158:14 | 86ca342a7b8a747f8a713ba39dad46c7a888d4cb |
| Content/Moon | 158:17 | d8b78336c38fa85c1c591717c90925779556eee4 |
| Content/Snowflake | 158:24 | 6995d56b9aea9071c24548d46dc3f19c55e04722 |
| Status/Shield | 158:27 | f6d321073b3c5bf876c0e2f876ef13dd7eda18e4 |
| Actions/Unlock | 158:33 | f86a84b4c331243b73750fd8c1324565411adaea |
| Actions/Sort | 158:40 | 1fcaa18cadb1a4500c74994ad38e2e2003adf49c |
| Content/List | 158:50 | ddee10d59fd58d110780817748d87800becabf51 |
| Content/Gauge | 158:56 | f8d30134ac2cf9d0bd036d8a0ad140271c5a7e10 |
| Arrows/Rotate CW | 158:62 | 9bcc192bdf9cfeda6148eacc1053abefcfc90f15 |
| Arrows/Rotate CCW | 158:68 | eaf31e5fcc850bda84dc7a655c9b63e9789c3f81 |
| Content/Bookmark Plus | 158:75 | 23241a761bb87a12f5c5cb1ab0ee6a9b5f715e28 |
| Actions/Eye Off | 158:81 | b86138635be46d86f0c9a515a3f51e6e222ee427 |
| Content/Tag | 162:7 | d5ca77775c921e0f4cee3905a72f28f16fc3ec00 |
| Content/Gift | 162:16 | b5f0d52a65b406db3dae17162ec8931e46fbf8c5 |
| Content/Briefcase | 162:22 | 20c2ef9d3cdb2eaed618e10a567b8b88ac0ebcb1 |
| Content/Truck | 162:30 | 87c38ca89d8e4b5694ff0e391928e67b21451d53 |
| Navigation/Compass | 162:36 | 2a410e256693aa9766b0f3834efb1249e67d0ddb |
| Content/Ticket | 162:44 | 2c3b99587ac3657ed1738ac97a17e64269f3cdf5 |
| Content/Plug | 162:52 | 9bce7c0177159a04d57aa80e3d137c6095617718 |
| Content/Fan | 162:58 | 42a38f3f30174b3db971258d72970262d4d81e66 |
| Content/Cart | 164:3728 | 40382e9774d33d509481ac98d867352be9247e06 |
| Navigation/Route | 164:3735 | eb69d5e1c4f7cb40774e074052436c254319eac6 |
| Content/Bike | 164:3743 | f0bc6159bb48b3b0a83847c8a69bfba2bc7bbe7a |
| Content/Timer | 164:3750 | f3edb875e1ff04d47d3f4fb3e3e65c01ed3b3f03 |
| Content/Battery Charging | 164:3758 | 474e4c101894383ca9cb80f5e62e8905197dd8a3 |
| Actions/Key | 164:3764 | 09a659edd82ee5a8824943d9b9157d582e0528ac |
| Content/Fuel | 164:3772 | fb5942b2e738a70c9aa0233c12ce871c0389041f |
| Finance/Id Card | 164:3781 | ba6ae6c75c2b8681d1ddc6502f31f6e38af6e751 |
| Content/Coffee | 164:3789 | 36ce626486646b6246d4879d3ed8e46c053ecbc5 |
| Content/Utensils | 164:3796 | 7c559381c3a0a56ebae530ff4a86cb4ef5a19e3e |
| Finance/Receipt | 164:3803 | b232785c1325401121b62eb3d867b9586bf6e890 |
| Finance/Percent | 164:3810 | 449bb03f806b2c6d71c5ec196e89da1a5678b173 |
| Navigation/Navigate | 164:3815 | 6bdbdcfbdb93292fa8dfb878b4bcb03b3781685e |
| Content/Music | 164:3822 | ca781ed6de0d82bc297ac08340b0f5747600b437 |
| Content/Dumbbell | 172:284 | aef2ad0556d1fe68c0e860a649520377cacbdfa5 |
| Content/Footsteps | 172:286 | ffe14df9267073cc58ccf2e70983010af2d3e21e |
| Actions/Shuffle | 179:397 | 580a632943773942edf6781b5447dcd6b70aee95 |
| Content/Disc | 179:399 | 8a4374a214c519d7f4b94c933f05f44b1bd58ae1 |
| Content/Paw | 167:22 | 5c05817d34748fea3ed24e45f05ee1c74b7edf43 |
| Finance/Banknote | 167:24 | f46203c89d06b140c4fa79a6241a894c7487f9fe |
| Finance/Coin | 167:26 | 4c512e19071d00e8f73e5ca035c928794ddddb6c |
| Content/Crown | 167:28 | f325b4832009985be902500638bc97dadabf578c |
| Content/Steering Wheel | 167:30 | ddfa7ee6a6d05fa827e6bf1f0e1c909a33ddf343 |

Новые в v1.24.0: тема и климат = Sun, Moon, Snowflake; безопасность = Shield, Unlock (открытый замок), Eye Off (скрыть пароль); перемотка плеера = Rotate CW / Rotate CCW (±15 с, число подписью Caption рядом); очередь, плейлист = List; скорость, показания = Gauge; сортировка = Sort; «сохранить на потом» = Bookmark Plus.
Новые в v1.25.0: цена, скидка, ярлык = Tag; подарок, бонус = Gift; вакансия, работа = Briefcase; доставка, курьер = Truck; навигация, исследовать = Compass; билет, купон = Ticket; зарядка, подключение = Plug; вентилятор, кондиционер = Fan.
Новые в v1.26.0: корзина = Cart; маршрут = Route; велосипед, самокат = Bike; таймер, секундомер = Timer; зарядка электромобиля = Battery Charging; ключ, доступ = Key; АЗС, топливо = Fuel; удостоверение, права = Id Card; кофе, напиток = Coffee; еда, ресторан = Utensils; чек, квитанция = Receipt; процент, скидка в процентах = Percent; навигатор, «в путь» = Navigate; музыка = Music.
Новые в v1.29.0: перемешать, случайный порядок = Shuffle; альбом, пластинка, диск = Disc.
Новые в v1.28.0: тренировка, спортзал = Dumbbell; шаги, ходьба, маршрут пешком = Footsteps. Музыка = Music, еда = Utensils, концерт, билет = Ticket, запись голоса = Mic, пульс = Pulse, вакансия = Briefcase, QR = Qr Code: они уже были, смотри по имени. У всех глифов рабочая область не больше 20×20.
Новые в v1.27.0: питомец, зоо = Paw; наличные = Banknote; чаевые, монета, баллы = Coin; премиум, уровень лояльности = Crown; руль, водитель, такси = Steering Wheel. Уже были, но их пропускают: Swap Vertical (59:2455, «Откуда / Куда»), Car (44:56), Flag (69:20): ищи по таблице выше.
Подбор: назад = Arrow Left; вперёд, «подробнее» = Chevron Right; раскрыть = Chevron Down; поиск = Search; показать пароль = Eye; рейтинг = Star Filled (заливка text/warning, в Light тёмно-янтарная; контурная Star для «оценить» и пустого рейтинга); запись, дата = Calendar; время = Clock; чат = Message; уведомления = Bell; профиль = User; главная = Home; закрыть = Close; готово = Check; добавить = Plus; загрузка = Spinner; избранное = Bookmark или Heart; фильтры = Filter; ещё/меню = More; редактировать = Edit; удалить = Trash; безопасность, PIN = Lock; QR = Qr Code; пополнить, вверх = Arrow Up; вывести, вниз = Arrow Down; перевод, отправить = Arrow Up Right; карта = Card; кошелёк, баланс = Wallet; покупки, заказ = Bag; информация = Info; место, адрес, город, отель, поездка = Map Pin; гости, люди, группа = Users; фото, изображение = Image; звонок, телефон = Phone; успех, «записано», «оплачено» = Check Circle; клиника, врач, здоровье = Medical Cross; поделиться = Share; интернет = Wifi; комнаты, спальня = Bed; площадь = Area; парковка, авто = Car; избранное добавлено = Heart Filled (заливка и обводка text/error, цвет не менять); статья или материал сохранены = Bookmark Filled (заливка и обводка accent/default; закладка не лайк, красное сердце для неё не бери); серия дней, огонь = Flame; курс, урок, словарь, книга = Book; награда, достижение = Trophy; язык, сайт, мир = Globe; настройки = Settings (шестерёнка; фильтры = Filter); звук, озвучка = Volume; неверно, ошибка в кружке = Close Circle (верно = Check Circle); закрыто, замок = Lock; самолёт, рейс, перелёт = Plane (наземный транспорт и «поездки» = Map Pin, Car); поменять местами «Откуда / Куда» = Swap Vertical; убавить = Minus (прибавить = Plus); проект, папка = Folder; статистика, график = Bar Chart; повтор, периодичность = Repeat; приоритет, метка, отметить = Flag; воспроизвести = Play, пауза = Pause, на 15 с вперёд/назад или следующий/предыдущий = Skip Forward / Skip Back; скачать, загрузка = Download; наушники, слушать, подкаст = Headphones; микрофон, запись, голос = Mic; свет, лампа, идея = Lightbulb; температура, термостат, отопление = Thermometer; включить, питание, выключить = Power; энергия, электричество, быстро = Bolt; вода, влажность, бойлер, полив = Droplet; камера, видеонаблюдение, съёмка = Camera; телевизор, экран, монитор = Tv; завершить звонок, положить трубку = Phone Off (позвонить = Phone; Phone без поворота как «завершить» не читается). Medical Cross на вкладке без подписи читается как «плюс в квадрате»: подпись вкладки («Врачи») обязательна. Spinner (1:162) только для загрузки: для питания, бойлера и фоновых режимов не бери (читается как «идёт загрузка»). Чего нет: шторы, колонка, розетка, замок открытый (бери ближайшую по смыслу и подписывай текстом).
