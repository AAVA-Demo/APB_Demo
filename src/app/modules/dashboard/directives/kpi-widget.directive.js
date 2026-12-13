(function(){
'use strict';
angular.module('creditCardApp.dashboard').directive('kpiWidget',function(){
return{
restrict:'E',
scope:{
label:'@',
value:'=',
trend:'@'
},
template:'<div class="kpi-card"><div class="kpi-value">{{value|number:2}}</div><div class="kpi-label">{{label}}</div></div>'
};
});
})();