(function(){
'use strict';
angular.module('creditCardApp')
.factory('CardRepositoryFactory',['$http','$q',function($http,$q){
var factory={};
factory.getCardById=function(cardId){
var deferred=$q.defer();
$http.get('/api/cards/'+cardId).then(function(response){
deferred.resolve(response.data);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
factory.getAllCards=function(){
var deferred=$q.defer();
$http.get('/api/cards').then(function(response){
deferred.resolve(response.data);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
return factory;
}]);
})();