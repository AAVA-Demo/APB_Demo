(function(){
'use strict';
angular.module('creditCardApp').service('creditCardService',['$http','$q',function($http,$q){
var service=this;
service.getCards=function(userId){
var deferred=$q.defer();
$http.get('/api/creditcards',{params:{userId:userId||'user123'}})
.then(function(response){
var cards=response.data.map(function(card){
return new CreditCardModel(card.cardId,card.cardNumber,card.creditLimit,card.currentBalance,card.cardType);
});
deferred.resolve(cards);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
service.getCardById=function(cardId){
var deferred=$q.defer();
$http.get('/api/creditcards/'+cardId)
.then(function(response){
var card=new CreditCardModel(response.data.cardId,response.data.cardNumber,response.data.creditLimit,response.data.currentBalance,response.data.cardType);
deferred.resolve(card);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
}]);
})();