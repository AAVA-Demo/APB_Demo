(function(){
'use strict';
angular.module('creditCardApp.cardManagement').service('CardDetailsService',['CreditCardDataFactory','$q',function(CreditCardDataFactory,$q){
let cachedCards=null;
this.getAllCards=function(){
const deferred=$q.defer();
if(cachedCards){
deferred.resolve(cachedCards);
}else{
CreditCardDataFactory.fetchCards().then(function(cards){
cachedCards=cards;
deferred.resolve(cards);
},function(error){
deferred.reject(error);
});
}
return deferred.promise;
};
this.getCardDetails=function(cardId){
const deferred=$q.defer();
CreditCardDataFactory.fetchCardById(cardId).then(function(card){
deferred.resolve(card);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
this.clearCache=function(){
cachedCards=null;
};
}]);
})();