(function(){
'use strict';
angular.module('cardManagementModule')
.factory('UserProfileFactory',['$http','$q','API_ENDPOINTS',function($http,$q,API_ENDPOINTS){
var factory={};
factory.getUserCards=function(userId){
var deferred=$q.defer();
deferred.resolve(['card1','card2','card3']);
return deferred.promise;
};
return factory;
}]);
})();