(function(){
'use strict';
angular.module('cardManagement').service('CardService',['CardRepositoryService','AuthService','$http','$q',function(CardRepositoryService,AuthService,$q){
var vm=this;
vm.getUserCards=function(userId){
if(!AuthService.isAuthenticated()){
return $q.reject('Not authenticated');
}
return CardRepositoryService.fetchCards(userId);
};
vm.getCardById=function(cardId){
return CardRepositoryService.fetchCardById(cardId);
};
}]);
})();