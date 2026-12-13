(function(){
'use strict';
angular.module('creditCardModule').factory('CardDetailsFactory',['$http','$q','AuthService',function($http,$q,AuthService){
var apiBase='https://mocki.io/v1';
var factory={};
factory.getCards=function(userId){
var deferred=$q.defer();
$http.get(apiBase+'/d9c4e5f2-3b1a-4c8d-9e7f-1a2b3c4d5e6f',{headers:{'Authorization':'Bearer '+AuthService.getSessionToken()}}).then(function(response){
var cards=response.data.cards||[];
cards.forEach(function(card){
card.availableCredit=(card.creditLimit||0)-(card.outstandingBalance||0);
});
deferred.resolve(cards);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
return factory;
}]);
})();