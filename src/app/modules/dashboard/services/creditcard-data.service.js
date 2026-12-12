(function(){
'use strict';
angular.module('dashboard.module').service('CreditCardDataService',['$http','$q','API_CONFIG',function($http,$q,API_CONFIG){const service=this;service.getAllCards=function(){const deferred=$q.defer();$http.get(API_CONFIG.baseUrl+'/cards').then(function(response){deferred.resolve(response.data);},function(error){deferred.reject(error);});return deferred.promise;};}]);
})();