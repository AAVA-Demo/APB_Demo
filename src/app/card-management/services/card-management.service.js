(function(){
'use strict';
angular.module('cardManagement')
.service('CardManagementService',['$http','$q','AuthFactory','NotificationService',function($http,$q,AuthFactory,NotificationService){
var self=this;
self.getAllCards=function(){
var deferred=$q.defer();
$http.get('/api/cards').then(function(response){
deferred.resolve(response.data);
},function(error){
NotificationService.showError('Failed to fetch cards');
deferred.reject(error);
});
return deferred.promise;
};
self.getCardById=function(cardId){
var deferred=$q.defer();
$http.get('/api/cards/'+cardId).then(function(response){
deferred.resolve(response.data);
},function(error){
NotificationService.showError('Failed to fetch card details');
deferred.reject(error);
});
return deferred.promise;
};
}]);
})();