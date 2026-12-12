(function(){
'use strict';
angular.module('dashboardModule').factory('KPIService',['CardDataService','$q',function(CardDataService,$q){
function getKPIs(){
return CardDataService.getKPIs().then(function(response){
return response.data;
});
}
function refreshKPIs(){
return getKPIs();
}
return{getKPIs:getKPIs,refreshKPIs:refreshKPIs};
}]);
})();