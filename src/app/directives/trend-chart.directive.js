(function(){
'use strict';
angular.module('creditCardApp').directive('trendChart',[function(){
return{restrict:'E',scope:{analyticsData:'='},link:function(scope,element){
const canvas=document.createElement('canvas');
element.append(canvas);
const ctx=canvas.getContext('2d');
let chartInstance=null;
scope.$watch('analyticsData',function(newVal){
if(newVal&&newVal.monthlyTrends){
if(chartInstance){chartInstance.destroy();}
const labels=newVal.monthlyTrends.map(m=>m.month);
const data=newVal.monthlyTrends.map(m=>m.amount);
chartInstance=new Chart(ctx,{type:'line',data:{labels:labels,datasets:[{label:'Monthly Spend',data:data,borderColor:'#36A2EB',fill:false}]},options:{responsive:true,maintainAspectRatio:false}});
}
});
scope.$on('$destroy',function(){
if(chartInstance){chartInstance.destroy();}
});
}};
}]);
})();