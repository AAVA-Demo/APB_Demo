(function(){
'use strict';
angular.module('creditCardApp').service('cardManagementService',['$http','$q','$interval','API_CONFIG',function($http,$q,$interval,API_CONFIG){
var self=this;
var cache={};
self.getCardDetails=function(cardIds){
var deferred=$q.defer();
var ids=Array.isArray(cardIds)?cardIds.join(','):cardIds;
$http.get(API_CONFIG.baseUrl+'/api/cards',{params:{cardIds:ids},timeout:3000}).then(function(response){
if(response.data){
response.data.forEach(function(card){
cache[card.cardId]=card;
});
deferred.resolve(response.data);
}else{
deferred.reject('No card data');
}
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
self.getCardById=function(cardId){
var deferred=$q.defer();
if(cache[cardId]){
deferred.resolve(cache[cardId]);
return deferred.promise;
}
$http.get(API_CONFIG.baseUrl+'/api/cards/'+cardId,{timeout:3000}).then(function(response){
if(response.data){
cache[cardId]=response.data;
deferred.resolve(response.data);
}else{
deferred.reject('Card not found');
}
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
self.refreshCards=function(cardIds,interval){
return $interval(function(){
self.getCardDetails(cardIds);
},interval||3000);
};
}]);})();