(function(){
'use strict';
angular.module('creditCardApp').service('creditCardDataService',['$http','$q','API_BASE_URL','authService',function($http,$q,API_BASE_URL,authService){
const self=this;
self.getAllCardSummaries=function(){
const token=authService.getToken();
return $http.get(`${API_BASE_URL}/cards/summary`,{headers:{Authorization:`Bearer ${token}`},cache:false}).then(res=>res.data).catch(err=>{console.error('Failed to fetch card summaries',err);return $q.reject(err);});
};
}]);
})();