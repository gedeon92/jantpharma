import { Component, ElementRef, OnInit, ViewChild, viewChild } from '@angular/core';
import timeGridPlugin from '@fullcalendar/timegrid'
import dayGridPlugin from '@fullcalendar/daygrid'
import frLocale from '@fullcalendar/core/locales/fr';
import interactionPlugin from '@fullcalendar/interaction';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ApiService } from '../../../service/api/api.service';
import moment from 'moment';

@Component({
  selector: 'app-pointage',
  templateUrl: './pointage.component.html',
  styleUrl: './pointage.component.scss',
})
export class PointageComponent implements OnInit {
  calendarOptions: any = {
    locales: [frLocale],
    initialView: 'timeGridWeek',
    plugins: [timeGridPlugin, dayGridPlugin, interactionPlugin],
    locale: 'fr',
    events: [],
    editable: false,
    eventOverlap: false,
    selectOverlap: false,
    firstDay: 1,
    allDaySlot: false,
    showNonCurrentDates: false, // Cache les jours en dehors du mois courant
    slotMinTime: '00:00:00',
    slotMaxTime: '23:59:00',
    headerToolbar: {
      left: 'prev,next today',
      center: 'title',
      right: 'timeGridDay,timeGridWeek,dayGridMonth,dayGridYear'
    },
    eventContent: this.eventContent.bind(this),
    dateClick: this.onDateClick.bind(this),
    datesSet: this.handleDatesSet.bind(this), // Utilisation de bind pour conserver le contexte

  };

  loading_get_pointage = false
  les_pointages: any[] = [];
  list: any[] = [];
  les_utilisateurs: any[] = [];
  selected_pointage: any = undefined
  filter: any = {
    text: "",
    date_debut: undefined,
    date_fin: undefined,
  }
  pointage: any = {
    longitude: '',
    latitude: '',
    ip: '',
    id_utilisateur_entreprise: this.api.current_entreprise.id_utilisateur_entreprise,
    id_session: "",
  }
  p: number = 1;

  user_entreprise: any
  loading_get_user_entreprise = false;
  loading_add_pointage = false;
  card_number = 0;
  loading_get_caisse_session = false;
  les_sessions_entreprise: any[] = [];
  @ViewChild('closeSessionModal') closeSessionModal!: ElementRef;

  constructor(public api: ApiService, private modalService: NgbModal) {

  }
  ngOnInit(): void {
    this.get_pointage();
    this.get_user_entreprise();
    this.get_actual_ip();
    // this.get_actual_localisation();
    this.get_entreprise_session();
  }

  handleDatesSet(info: any) {
    console.log('Dates Set', info, 'Current View:', info.view.type, 'Start Date:', info.start, 'End Date:', info.end);
    this.filter.date_debut = moment(info.start).format("YYYY-MM-DD")
    this.filter.date_fin = moment(info.end).format("YYYY-MM-DD")
    this.filter_change(info)
    this.adapt_card_number(info.view.type);//la fonction qui adapte le nombre de jour pointé sur les cartes
  }
  onDateClick(event: any) {
    console.log("onDateClick = ", event)
  }
  onEventClick(event: any) {
    console.log("onEventClick = ", event)
  }
  eventContent(info: any) {
    const eventEl = document.createElement('div');
    eventEl.innerHTML = info.event.title;
    return { domNodes: [eventEl] };
  }
  adapt_card_number(type: any) {//la fonction qui adapte le nombre de jour pointé sur les cartes
    console.warn("type    ....", type);
    if (type == 'timeGridWeek') {
      this.card_number = 5;
    } else if (type == 'dayGridMonth') {
      this.card_number = 20;
    } else if (type == 'timeGridDay') {
      this.card_number = 1;
    } else if (type == 'dayGridYear') {
      this.card_number = 240;
    }
  }
  get_pointage() {
    let params: any = { "id_entreprise": this.api.current_entreprise.id_entreprise, "id_utilisateur": this.api.token.user_connected.id_utilisateur }
    // if ([1, 14].find((p: number) => p == +this.api.token.user_connected.id_privilege)) {// admin
    //   params = {}
    // }
    console.log("params= ", params)
    this.loading_get_pointage = true;
    this.api.taf_post("pointage/get_with_utilisateur", params, (reponse: any) => {
      if (reponse.status) {
        this.les_pointages = reponse.data;

        this.filter_change();
        console.log("Opération effectuée avec succés sur la table pointage. Réponse= ", reponse);
      } else {
        console.log("L'opération sur la table pointage a échoué. Réponse= ", reponse);
        this.api.Swal_error("L'opération a echoué")
      }
      this.loading_get_pointage = false;
    }, (error: any) => {
      this.loading_get_pointage = false;
    })
  }
  build_calendar(data: any, info?: any) {
    console.log("datap", data);
    let built_events = data.map((one_day: any) => {
      let startDate = moment(one_day.createdAt);
      let startTime = startDate.format("HH:mm");
      let dateDebutTime = moment(one_day.date_debut, "HH:mm:ss").format("HH:mm");

      let res: any = {
        start: startDate.format("YYYY-MM-DD HH:mm"),
        title: `${startTime} - U°${one_day.id_utilisateur} - ${one_day.prenom.charAt(0).toUpperCase()}.${one_day.nom.toUpperCase()}`
      };

      // Calcul de la différence en minutes
      res.retard = startDate.diff(moment(`${startDate.format("YYYY-MM-DD")} ${dateDebutTime}`, "YYYY-MM-DD HH:mm"), "minutes");

      if (res.retard < 30) {
        res.color = "green";
      } else if (res.retard < 60) {
        res.color = "#ffc107";
      } else {
        res.color = "red";
      }

      return res;
    });

    this.calendarOptions.events = built_events;
    console.log("built_events= ", built_events);
  }

  openModal_add_pointage() {
    // let options: any = {
    //   centered: true,
    //   scrollable: true,
    //   size: "lg"//'sm' | 'lg' | 'xl' | string
    // }
    // const modalRef = this.modalService.open(AddpointageComponent, { ...options, backdrop: 'static' })
    // modalRef.result.then((result: any) => {
    //   console.log('Modal closed with:', result);
    //   if (result?.status) {
    //     this.get_pointage()
    //   } else {

    //   }
    // })
  }
  openModal_edit_pointage(one_pointage: any) {
    // let options: any = {
    //   centered: true,
    //   scrollable: true,
    //   size: "lg"//'sm' | 'lg' | 'xl' | string
    // }
    // const modalRef = this.modalService.open(EditpointageComponent, { ...options, backdrop: 'static', })
    // modalRef.componentInstance.pointage_to_edit = one_pointage;
    // modalRef.result.then((result: any) => {
    //   console.log('Modal closed with:', result);
    //   if (result?.status) {
    //     this.get_pointage()
    //   } else {

    //   }
    // })
  }

  filter_change(info?: any) {
    console.log("filter= ", this.filter)
    console.log("list= ", this.list)
    this.list = this.les_pointages.filter((one_pointage: any) => {
      let text = this.filter.text == "" || JSON.stringify(one_pointage).toLowerCase().includes(this.filter.text.toLowerCase())// text
      let date_debut = !this.filter.date_debut || moment(one_pointage.createdAt).isSameOrAfter(this.filter.date_debut)
      let date_fin = !this.filter.date_debut || moment(one_pointage.createdAt).isSameOrBefore(this.filter.date_fin)
      return text && date_debut && date_fin
    })
    this.build_calendar(this.list, info)

    this.les_utilisateurs = this.list.reduce((res: any[], actu: any) => {
      let utilisateur_existe_index = res.findIndex((one: any) => one.id_utilisateur == actu.id_utilisateur)
      if (utilisateur_existe_index != -1) {
        res[utilisateur_existe_index].les_pointages.push(actu)
      } else {
        actu.les_pointages = [Object.assign({}, actu)]
        res.push(actu)
      }
      return res
    }, [])
      .map((one_utilisateur: any) => {
        one_utilisateur.jour = 20
        one_utilisateur.total_jour = 24
        return one_utilisateur
      })
  }
  clique(one_utilisateur: any) {
    one_utilisateur.checked = !(one_utilisateur.checked || false)
  }



  get_user_entreprise() {//Récupération des informations de l'entreprise de l'utilisateur
    this.loading_get_user_entreprise = true;
    this.api.taf_post(
      'entreprise/get',
      { id_entreprise: this.api.current_entreprise.id_entreprise },
      (reponse: any) => {
        if (reponse.status) {
          console.log('Opération effectuée avec succés sur la table entreprise. Réponse= ', reponse);
          this.user_entreprise = reponse.data[0];
          console.log('user entreprise', this.user_entreprise);
        } else {
          console.log("L'opération sur la table entreprise a échoué. Réponse= ", reponse);
          alert("L'opération a echoué");
        }
        this.loading_get_user_entreprise = false;
      },
      (error: any) => {
        this.loading_get_user_entreprise = false;
      }
    );
  }


  get_actual_localisation(id_session: any) {   // Récupération de géolocalisation(longitude,latitude) automatiquement
    this.pointage.id_session = id_session;
    this.closeSessionModal.nativeElement.click();
    if (navigator.geolocation) {
      this.loading_add_pointage = true;
      navigator.geolocation.getCurrentPosition(position => {
        this.pointage.longitude = position.coords.longitude;
        this.pointage.latitude = position.coords.latitude;
        // this.sendLocationToBackend();
        console.log("position:", position);
        console.log("longitude:", this.pointage.longitude, "latittude", this.pointage.latitude);
        let distance_m = this.can_user_log();
        console.log("distance:", distance_m);
        if (distance_m <= 100) {
          this.add_pointage();
        } else {
          this.api.Swal_info("Pointage rejeté, veuillez-vous rapprochez de l'entreprise(à 100 mètre)");
          this.loading_add_pointage = false;
        }
      });
    } else {
      console.error("Geolocation is not supported by this browser.");
    }
  }


  get_actual_ip() {  // Récupération de l'ip actuel automatiquement
    let apiKey = '37f1dffb986ad980242eadef304c9a91200d0d6c942b937dfe3deb50';
    fetch(`https://api.ipdata.co?api-key=${apiKey}`)
      .then((res) => res.json())
      .then((data) => {
        this.pointage.ip = data.ip
        console.log("ip : ", this.pointage.ip);
      });
  }

  can_user_log() {//cette fonction vérifie si l'utilisateur est à proximité de l'entreprise pour pouvoir se pointer

    //utilisation de la formule de la distance haversinienne
    const earthRadius = 6371; // Rayon de la Terre en km

    const distance_latitude = (this.user_entreprise.latitude - this.pointage.latitude) * Math.PI / 180;
    const distance_logintude = (this.user_entreprise.longitude - this.pointage.longitude) * Math.PI / 180;

    const a = Math.sin(distance_latitude / 2) * Math.sin(distance_latitude / 2) +
      Math.cos(this.pointage.latitude) * Math.cos(this.user_entreprise.latitude) *
      Math.sin(distance_logintude / 2) * Math.sin(distance_logintude / 2);

    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

    const distance_km = earthRadius * c;
    const distance_m = distance_km * 1000;

    return distance_m;
  }

  add_pointage() {//la fonction qui pointage l'utilisateur
    this.loading_add_pointage = true;
    console.warn("poinatge", this.pointage);
    this.api.taf_post('pointage/add', this.pointage, (reponse: any) => {
      if (reponse.just_pointed) {
        this.api.Swal_info("Vous avez déja pointé pour aujourd'hui");
      } else {
        if (reponse.status) {
          this.api.Swal_success("Pointage fait avec succès");
          this.get_pointage();
          console.log('Opération effectuée avec succés sur la table pointage. Réponse= ', reponse);
        } else {
          console.log("L'opération sur la table pointage a échoué. Réponse= ", reponse);
          this.api.Swal_error("L'opération a echoué");
        }
      }
      this.loading_add_pointage = false;
    },
      (error: any) => {
        this.loading_add_pointage = false;
      }
    );
  }

  get_entreprise_session() {
    this.loading_get_caisse_session = true;
    this.api.taf_post("caisse_session/get", { "id_entreprise": +this.api.current_entreprise.id_entreprise }, (reponse: any) => {
      if (reponse.status) {
        this.les_sessions_entreprise = reponse.data
        console.log("Opération effectuée avec succés sur la table caisse_session. Réponse= ", reponse);
      } else {
        console.log("L'opération sur la table caisse_session a échoué. Réponse= ", reponse);
        alert("L'opération a echoué")
      }
      this.loading_get_caisse_session = false;
    }, (error: any) => {
      this.loading_get_caisse_session = false;
    })
  }

}
