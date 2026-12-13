(function(){
'use strict';
angular.module('creditCardApp').service('RealtimeRefreshService',['$interval','CreditCardDataService',function($interval,CreditCardDataService){
var intervalPromise=null;
this.startPolling=function(callback,intervalMs){
if(intervalPromise){
$interval.cancel(intervalPromise);
}
intervalMs=intervalMs||30000;
intervalPromise=$interval(function(){
CreditCardDataService.fetchAllCardsAndComputeKpis().then(function(data){
if(callback){
callback(data);
}
});
},intervalMs);
};
this.stopPolling=function(){
if(intervalPromise){
$interval.cancel(intervalPromise);
intervalPromise=null;
}
};
}]);
})();