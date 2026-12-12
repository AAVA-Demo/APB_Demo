(function(){
'use strict';
angular.module('dashboardModule').factory('KpiModel',[function(){
var KpiModel={};
KpiModel.create=function(label,value,unit,icon,trend){
return{
label:label,
value:value,
unit:unit,
icon:icon,
trend:trend
};
};
return KpiModel;
}]);
})();