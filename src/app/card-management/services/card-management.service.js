(function(){
'use strict';
angular.module('cardManagement').service('CardManagementService',['CardDataFactory','AuthService','$q',function(CardDataFactory,AuthService,$q){
const maskCardNumber=function(cardNumber){
if(!cardNumber||cardNumber.length<4)return'****';
const last4=cardNumber.slice(-4);
return`**** **** **** ${last4}`;
};
this.getAllCards=function(){
if(!AuthService.isAuthenticated()){
return $q.reject('User not authenticated');
}
return CardDataFactory.fetchCards().then(cards=>{
return cards.map(card=>({
...card,cardNumber:maskCardNumber(card.cardNumber)
}));
});
};
this.getCardDetails=function(cardId){
if(!AuthService.isAuthenticated()){
return $q.reject('User not authenticated');
}
return CardDataFactory.fetchCardById(cardId).then(card=>({
...card,cardNumber:maskCardNumber(card.cardNumber)
}));
};
this.getCardSpendSummary=function(cardId){
return CardDataFactory.fetchCardSpend(cardId);
};
}]);
})();