(function(){
'use strict';
angular.module('creditCardApp').service('CreditCardService',['DashboardApiFactory','$q',function(DashboardApiFactory,$q){
const self=this;
self.getPortfolio=function(){
const deferred=$q.defer();
DashboardApiFactory.getCards().then(function(response){
deferred.resolve(response.data);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
self.getCardById=function(cardId){
const deferred=$q.defer();
DashboardApiFactory.getCardById(cardId).then(function(response){
deferred.resolve(response.data);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
}]);
})();