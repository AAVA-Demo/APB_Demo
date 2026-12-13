(function(){
'use strict';
angular.module('creditCardApp').service('CreditCardService',['$http','$q','AuthService',function($http,$q,AuthService){
var self=this;
var apiBase='/api';
var cardCache={};
self.getCardDetails=function(cardId){
if(cardCache[cardId]){
return $q.resolve(cardCache[cardId]);
}
var deferred=$q.defer();
$http({
method:'GET',
url:apiBase+'/cards/'+cardId,
headers:{'Authorization':'Bearer '+AuthService.getToken()}
}).then(function(response){
cardCache[cardId]=response.data;
deferred.resolve(response.data);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
self.enrichWithCardDetails=function(transactions){
var deferred=$q.defer();
var promises=[];
angular.forEach(transactions,function(txn){
if(txn.cardId&&!txn.cardName){
promises.push(self.getCardDetails(txn.cardId).then(function(card){
txn.cardName=card.cardName;
txn.cardNumber=card.cardNumber;
},function(){
txn.cardName='Unknown';
}));
}
});
$q.all(promises).then(function(){
deferred.resolve(transactions);
});
return deferred.promise;
};
}]);
})();