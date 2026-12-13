(function(){
'use strict';
angular.module('analytics').directive('spendingChart',function(){
return{
restrict:'E',scope:{data:'=',type:'@'},template:'<div><canvas id="{{chartId}}"></canvas></div>',link:function(scope,element,attrs){
scope.chartId='chart-'+Math.random().toString(36).substr(2,9);
let chart=null;
scope.$watch('data',function(newData){
if(newData){
const canvas=element.find('canvas')[0];
const ctx=canvas.getContext('2d');
if(chart){chart.destroy();}
if(scope.type==='line'){
const labels=newData.map(function(d){return d.month;});
const values=newData.map(function(d){return d.totalSpend;});
chart=new Chart(ctx,{type:'line',data:{labels:labels,datasets:[{label:'Monthly Spend',data:values,borderColor:'#337ab7',backgroundColor:'rgba(51,122,183,0.1)',fill:true}]},options:{responsive:true,maintainAspectRatio:false}});
}else if(scope.type==='bar'){
const labels=newData.map(function(d){return d.category;});
const values=newData.map(function(d){return d.amount;});
chart=new Chart(ctx,{type:'bar',data:{labels:labels,datasets:[{label:'Category Spend',data:values,backgroundColor:'#5cb85c'}]},options:{responsive:true,maintainAspectRatio:false}});
}
}
});
scope.$on('$destroy',function(){
if(chart){chart.destroy();}
});
}
};
});
})();