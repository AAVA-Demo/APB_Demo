(function(){
'use strict';
angular.module('creditCardApp')
.factory('CardInfoFactory',['$http','$q',function($http,$q){
var factory={};
factory.getCardDetails=function(cardId){
var deferred=$q.defer();
$http.get('/api/cards/'+cardId).then(function(response){
var card=response.data||{};
card.usagePercentage=card.creditLimit>0?((card.currentBalance||0)/card.creditLimit*100):0;
deferred.resolve(card);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
return factory;
}]);
})();