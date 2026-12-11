(function(){
'use strict';
angular.module('cardManagement').service('CardAnalysisService',['ApiService','$q',function(ApiService,$q){
this.getAllCards=function(){
var deferred=$q.defer();
ApiService.get('/cards').then(function(cards){
if(cards&&cards.length>0){
cards.forEach(function(card){
if(card.creditLimit>0){
card.utilizationRate=((card.outstandingBalance/card.creditLimit)*100).toFixed(2);
}else{
card.utilizationRate=0;
}
});
}
deferred.resolve(cards);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
this.getCardById=function(cardId){
var deferred=$q.defer();
ApiService.get('/cards/'+cardId).then(function(card){
if(card&&card.creditLimit>0){
card.utilizationRate=((card.outstandingBalance/card.creditLimit)*100).toFixed(2);
}
deferred.resolve(card);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
}]);
})();