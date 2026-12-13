(function(){
'use strict';
angular.module('dashboardModule').service('DashboardDataService',[function(){
this.formatCurrency=function(value){
return'$'+value.toFixed(2).replace(/\d(?=(\d{3})+\.)/g,'$&,');
};
this.formatDate=function(date){
return new Date(date).toLocaleString();
};
}]);
})();