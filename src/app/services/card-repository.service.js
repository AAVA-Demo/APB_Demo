(function(){
'use strict';
angular.module('creditCardApp').service('CardRepositoryService',['CardApiService','EncryptionService','$q','$interval',function(CardApiService,EncryptionService,$q,$interval){
var cache=null;
var refreshInterval=null;
var self=this;
this.getUserCards=function(){
var deferred=$q.defer();
if(cache){
deferred.resolve(cache);
}else{
CardApiService.fetchCards().then(function(data){
var decrypted=data.map(function(card){
var c=angular.copy(card);
c.cardNumber=EncryptionService.decrypt(c.cardNumber);
c.cardNumber=self.maskCardNumber(c.cardNumber);
return c;
});
cache=decrypted;
deferred.resolve(cache);
},function(error){
deferred.reject(error);
});
}
return deferred.promise;
};
this.getCardById=function(cardId){
var deferred=$q.defer();
this.getUserCards().then(function(cards){
var card=cards.find(function(c){return c.cardId===cardId;});
if(card){
deferred.resolve(card);
}else{
deferred.reject('Card not found');
}
});
return deferred.promise;
};
this.maskCardNumber=function(cardNumber){
if(!cardNumber||cardNumber.length<4)return cardNumber;
var last4=cardNumber.slice(-4);
return '**** **** **** '+last4;
};
this.startAutoRefresh=function(){
if(refreshInterval)return;
refreshInterval=$interval(function(){
cache=null;
self.getUserCards();
},3000);
};
this.stopAutoRefresh=function(){
if(refreshInterval){
$interval.cancel(refreshInterval);
refreshInterval=null;
}
};
}]);
})();