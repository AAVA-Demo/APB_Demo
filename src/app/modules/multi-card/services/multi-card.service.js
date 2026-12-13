(function(){
'use strict';
angular.module('creditCardApp.multiCard').service('MultiCardService',['CardDataFactory','$q','$rootScope',function(CardDataFactory,$q,$rootScope){
const self=this;
const cardCache=new Map();
let selectedCardId=null;
self.setSelectedCard=function(cardId){
selectedCardId=cardId;
const deferred=$q.defer();
if(cardCache.has(cardId)){
deferred.resolve(cardCache.get(cardId));
$rootScope.$broadcast('cardUpdated',cardCache.get(cardId));
}else{
CardDataFactory.getCardDetails(cardId).then(function(card){
cardCache.set(cardId,card);
deferred.resolve(card);
$rootScope.$broadcast('cardUpdated',card);
},function(error){
deferred.reject(error);
});
}
return deferred.promise;
};
self.getSelectedCardId=function(){
return selectedCardId;
};
self.clearCache=function(){
cardCache.clear();
};
}]);
})();