(function(){
'use strict';
angular.module('transactionModule').service('CreditCardService',['CreditCardDataFactory','AuthService','$q',function(CreditCardDataFactory,AuthService,$q){
var vm=this;
var cardMap={};
var cardsLoaded=false;
vm.loadCards=function(){
var deferred=$q.defer();
if(cardsLoaded){
deferred.resolve(cardMap);
}else{
var userId=AuthService.getUserId();
CreditCardDataFactory.fetchCreditCards(userId).then(function(cards){
cards.forEach(function(card){
cardMap[card.cardId]=card;
});
cardsLoaded=true;
deferred.resolve(cardMap);
},function(error){
deferred.reject(error);
});
}
return deferred.promise;
};
vm.getCardMap=function(){
return cardMap;
};
vm.loadCards();
}]);
})();