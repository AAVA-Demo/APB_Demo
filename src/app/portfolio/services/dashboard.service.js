(function(){
'use strict';
angular.module('portfolioModule').service('DashboardService',['KPIAggregationFactory','$http','$q','AuthService',function(KPIAggregationFactory,$http,$q,AuthService){
var self=this;
self.loadPortfolioData=function(){
if(!AuthService.isAuthenticated()){return $q.reject('Not authenticated');}
return $http.get('/api/portfolio').then(function(response){
var cards=response.data;
var kpis=KPIAggregationFactory.calculateKPIs(cards);
return{kpis:kpis,cards:cards,isLoading:false,errorMessage:''};
},function(error){
return $q.reject(error);
});
};
}]);
})();