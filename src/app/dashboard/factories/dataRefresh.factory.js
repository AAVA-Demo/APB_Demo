(function(){
'use strict';
angular.module('creditCardDashboard').factory('DataRefreshFactory',['$interval',function($interval){
var refreshInterval=null;
return{
startRefresh:function(callback){
if(refreshInterval){
$interval.cancel(refreshInterval);
}
refreshInterval=$interval(callback,30000);
},
stopRefresh:function(){
if(refreshInterval){
$interval.cancel(refreshInterval);
refreshInterval=null;
}
}
};
}]);
})();