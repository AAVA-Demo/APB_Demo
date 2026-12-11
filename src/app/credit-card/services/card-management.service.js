(function(){
'use strict';
angular.module('creditCardModule').service('CardManagementService',['CardDataService','$q',function(CardDataService,$q){
const service=this;
let cachedCards=null;
service.getAllCards=function(){
if(cachedCards){
const deferred=$q.defer();
deferred.resolve(cachedCards);
return deferred.promise;
}
return CardDataService.fetchCards().then(function(cards){
cachedCards=cards;
return cards;
});
};
service.getCardById=function(cardId){
const deferred=$q.defer();
if(cachedCards){
const card=cachedCards.find(function(c){return c.cardId===cardId;});
if(card){
deferred.resolve(card);
}else{
CardDataService.fetchCardById(cardId).then(function(card){
deferred.resolve(card);
},function(error){
deferred.reject(error);
});
}
}else{
CardDataService.fetchCardById(cardId).then(function(card){
deferred.resolve(card);
},function(error){
deferred.reject(error);
});
}
return deferred.promise;
};
service.clearCache=function(){
cachedCards=null;
};
}]);
})();