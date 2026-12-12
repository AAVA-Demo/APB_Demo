(function(){
'use strict';
angular.module('creditCardApp')
.factory('CardDataFactory',['$http','$q',function($http,$q){
var factory={};
factory.fetchAllCardsData=function(){
var deferred=$q.defer();
$http.get('/api/cards/all').then(function(response){
var cards=response.data||[];
deferred.resolve(cards);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
factory.getCardDetails=function(cardId){
var deferred=$q.defer();
$http.get('/api/cards/'+cardId).then(function(response){
deferred.resolve(response.data);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
return factory;
}]);
})();