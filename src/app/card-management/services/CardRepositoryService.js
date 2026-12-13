(function(){
'use strict';
angular.module('cardManagement').service('CardRepositoryService',['EncryptionService','$http','$q',function(EncryptionService,$http,$q){
var vm=this;
vm.fetchCards=function(userId){
return $http.get('/api/users/'+userId+'/cards').then(function(response){
var cards=response.data.map(function(card){
card.cardNumber=EncryptionService.maskCardNumber(card.cardNumber);
return card;
});
return cards;
});
};
vm.fetchCardById=function(cardId){
return $http.get('/api/cards/'+cardId).then(function(response){
var card=response.data;
card.cardNumber=EncryptionService.maskCardNumber(card.cardNumber);
return card;
});
};
}]);
})();