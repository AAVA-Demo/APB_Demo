(function(){
'use strict';
angular.module('cardManagementModule').service('CardManagementService',['$http','$q','AuthService',function($http,$q,AuthService){
var vm=this;
vm.getAllCards=function(userId){
var deferred=$q.defer();
$http({
method:'GET',
url:'/api/cards',
params:{userId:userId},
headers:AuthService.getAuthHeaders()
}).then(function(response){
var cards=(response.data||[]).map(function(card){
card.maskedCardNumber='**** **** **** '+card.cardNumber.slice(-4);
return card;
});
deferred.resolve(cards);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
vm.getCardDetails=function(cardId){
var deferred=$q.defer();
$http({
method:'GET',
url:'/api/cards/'+cardId,
headers:AuthService.getAuthHeaders()
}).then(function(response){
var card=response.data;
card.maskedCardNumber='**** **** **** '+card.cardNumber.slice(-4);
deferred.resolve(card);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
vm.getCardSpendAnalysis=function(cardId){
var deferred=$q.defer();
$http({
method:'GET',
url:'/api/cards/'+cardId+'/spend-analysis',
headers:AuthService.getAuthHeaders()
}).then(function(response){
deferred.resolve(response.data);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
vm.addCard=function(cardData){
var deferred=$q.defer();
$http({
method:'POST',
url:'/api/cards',
data:cardData,
headers:AuthService.getAuthHeaders()
}).then(function(response){
deferred.resolve(response.data);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
}]);
})();