import { AfterContentInit, AfterViewInit, Component, ElementRef, Input, OnInit, ViewChild } from '@angular/core';
import { AssistanceApiService } from '../../../../service/assistanceApi/assistance-api.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../../../service/api/api.service';
import { FormattagePipe } from '../../../../pipe/formattage.pipe';



@Component({
  selector: 'app-list-message',
  imports: [CommonModule, FormsModule, FormattagePipe],
  providers: [],
  standalone: true,
  templateUrl: './list-message.component.html',
  styleUrls: ['./list-message.component.css']
})
export class ListMessageComponent implements OnInit, AfterViewInit {
  @Input()
  wrapper: any
  // ={
  //   route:"/home/sgco/client"
  // }
  form: any = {
    text: "",
    loading: false,
    auteur: "moi"
  }
  reponse: any = {}
  les_messages: any[] = []
  thread: any = {}
  @ViewChild('inputField') inputElement!: ElementRef;

  constructor(public api: AssistanceApiService, public api1: ApiService) { }
  ngOnInit(): void {
    this.get_ai()
  }

  ngAfterViewInit() {
    this.inputElement.nativeElement.focus(); // Met le focus dès le chargement
  }

  get_ai() {
    this.form.loading = true;
    this.api.taf_post("ai/get", { id_utilisateur: this.api1.infos.current_entreprise.id_utilisateur }, (reponse: any) => {
      if (reponse.status) {
        this.thread = reponse.thread
        this.les_messages = reponse.data.reduce((res: any[], one: any) => {
          res.push({ auteur: "moi", text: one.question })
          res.push({ auteur: "ai", text: one.reponse })
          return res
        }, []);
        this.scrollToBottom(500);
        console.log("Opération effectuée avec succés sur la table faq. Réponse= ", reponse);
      } else {
        console.log("L'opération sur la table faq a échoué. Réponse= ", reponse);
        this.api.Swal_error("L'opération a echoué")
      }
      this.form.loading = false;
    }, (error: any) => {
      this.form.loading = false;
    })
  }
  add_ai() {
    this.form.loading = true;
    this.les_messages.push(Object.assign({}, this.form))
    this.scrollToBottom(500);
    let data = {
      "model": "gpt-4o-mini",
      'messages': [
        {
          'role': 'system',
          'content': `Tu es un assistant IA interne pour l'entreprise JANT TECH SARL`
        }
      ],
      question_reponse: {
        question: this.form.text,
        id_utilisateur: this.api1.infos.token.token_key.token_decoded.taf_data.id_utilisateur
      }
    }
    // questions précédentes de l'utilisateur pour qu'il garde le contexte
    this.les_messages.forEach((one_message: any) => {
      if (one_message.auteur === 'moi') {
        data.messages.push({ 'role': 'user', 'content': one_message.text })
      } else {
        data.messages.push({ 'role': 'assistant', 'content': one_message.text })
      }
    })
    console.log(data);
    console.log(this.api1.infos.token.token_key.token_decoded);

    this.api.taf_post("ai/add", data, (reponse: any) => {
      if (reponse.status) {
        this.form.text = ""
        this.reponse = reponse.data
        // Parcours du JSON pour récupérer le message
        if (this.reponse && this.reponse.choices && this.reponse.choices.length > 0) {
          this.les_messages.push({
            text: this.reponse.choices[0].message.content,
            auteur: "ai"
          })
          this.scrollToBottom(500);
        } else {
          console.error('La réponse ne contient pas de choix.');
        }
        // this.reponse = JSON.parse(JSON.stringify(reponse.data))

        console.log("Opération effectuée avec succés sur la table faq. Réponse= ", reponse);
      } else {
        console.log("L'opération sur la table faq a échoué. Réponse= ", reponse);
        this.api.Swal_error("L'opération a echoué")
      }
      this.form.loading = false;
    }, (error: any) => {
      this.form.loading = false;
    })
  }
  add_ai_with_tread() {
    this.form.loading = true;
    this.les_messages.push(Object.assign({}, this.form))
    this.scrollToBottom(500);
    let data = {
      'messages': [
        {
          'role': 'system',
          'content': `Tu es un assistant IA interne pour l'entreprise JANT TECH SARL. `
        }
        
      ],
      question_reponse: {
        question: `${this.form.text}`,
        id_utilisateur: this.api1.infos.token.token_key.token_decoded.taf_data.id_utilisateur
      },
      thread: this.thread
    }
    console.log(data);

    this.api.taf_post("ai/add_with_thread", data, (reponse: any) => {
      if (reponse.status) {
        this.form.text = ""
        this.reponse = reponse.data
        // Parcours du JSON pour récupérer le message
        if (this.reponse && this.reponse[0]) {
          this.les_messages.push({
            text: this.reponse[0].text.value,
            auteur: "ai"
          })
          this.scrollToBottom(500);
        } else {
          console.error('La réponse est incorrect.');
        }
        // this.reponse = JSON.parse(JSON.stringify(reponse.data))

        console.log("Opération effectuée avec succés sur la table faq. Réponse= ", reponse);
      } else {
        console.log("L'opération sur la table faq a échoué. Réponse= ", reponse);
        this.api.Swal_error("L'opération a echoué")
      }
      this.form.loading = false;
    }, (error: any) => {
      this.form.loading = false;
    })
  }


  // Méthode pour scroller vers le bas
  scrollToBottom(delay: number): void {
    try {
      let element: any
      if (this.wrapper) {
        element = document.getElementsByClassName("offcanvas-body")[0]
      } else {
        element = document.getElementsByClassName("layout-page")[0]
        console.log("route ",element);
      }

      setTimeout(() => {
        element.scrollTop = element.scrollHeight;
        this.ngAfterViewInit()
      }, delay);
    } catch (err) {
      console.warn('Erreur lors du scroll :', err);
    }
  }
}