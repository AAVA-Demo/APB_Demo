(function(){
'use strict';
angular.module('app.dashboard').directive('kpiWidget',[function(){
return{
restrict:'E',
scope:{value:'=',label:'@'},
template:'<div class="kpi-widget"><div class="kpi-value">{{value|currency:"₹":0}}</div><div class="kpi-label">{{label}}</div></div>'
};
}]);
})();