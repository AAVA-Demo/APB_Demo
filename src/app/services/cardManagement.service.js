(function(){
'use strict';
angular.module('creditCardApp').service('CardManagementService',['CardApiService','$q',function(CardApiService,$q){
this.getAllCards=function(){
var deferred=$q.defer();
CardApiService.fetchCards().then(function(cards){
deferred.resolve(cards);}).catch(function(error){
deferred.reject(error);});
return deferred.promise;
};
this.getCardById=function(cardId){
return CardApiService.fetchCardById(cardId);
};
}]);
})();