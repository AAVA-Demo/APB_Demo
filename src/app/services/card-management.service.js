(function(){
'use strict';
angular.module('creditCardApp').service('CardManagementService',['CardDataFactory','$q',function($factory,$q){
var service=this;
service.getAllCards=function(){
var deferred=$q.defer();
$factory.fetchAllCards().then(function(cards){
deferred.resolve(cards);
}).catch(function(error){
deferred.reject(error);
});
return deferred.promise;
};
service.getCardById=function(cardId){
var deferred=$q.defer();
$factory.fetchCardById(cardId).then(function(card){
deferred.resolve(card);
}).catch(function(error){
deferred.reject(error);
});
return deferred.promise;
};
service.compareCards=function(cards){
if(!cards||!Array.isArray(cards)){
return null;
}
var comparison={
cards:cards,
totalLimit:0,
totalBalance:0,
averageUtilization:0
};
var totalUtil=0;
cards.forEach(function(card){
comparison.totalLimit+=(card.creditLimit||0);
comparison.totalBalance+=(card.currentBalance||0);
totalUtil+=(card.utilizationPercentage||0);
});
comparison.averageUtilization=cards.length>0?totalUtil/cards.length:0;
return comparison;
};
}]);
})();